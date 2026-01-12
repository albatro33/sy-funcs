import { useCallback } from 'react';
import { Path, Setter } from './types';
import { useChange, UseChangeOptions } from './useChange';
import { useValidation, UseValidationOptions } from './useValidation';

export interface UseValidatedChangeOptions extends UseChangeOptions {
  validation?: UseValidationOptions;
  validateOn?: 'change' | 'blur' | 'never';
  autoFocus?: boolean;
}

/**
 * validation이 통합된 useChange 훅
 * 
 * @example
 * const { handleChange, handleBlur, errors, validate } = useValidatedChange(
 *   state,
 *   setState,
 *   {
 *     validation: {
 *       rules: {
 *         'user.email': [validators.required(), validators.email()],
 *       }
 *     },
 *     validateOn: 'blur'
 *   }
 * );
 * 
 * <input 
 *   onChange={handleChange(['user', 'email'])}
 *   onBlur={handleBlur(['user', 'email'])}
 * />
 * {errors['user.email'] && <span>{errors['user.email']}</span>}
 */
export function useValidatedChange<T>(
  state: T,
  setter: Setter<T>,
  options?: UseValidatedChangeOptions
) {
  const { validation, validateOn = 'blur', autoFocus = false, ...changeOptions } = options || {};
  
  const handleChange = useChange(setter, changeOptions);
  
  const validationHook = validation
    ? useValidation(state, { ...validation, autoFocus })
    : null;

  /**
   * change 이벤트 핸들러 (validation 포함)
   */
  const handleChangeWithValidation = useCallback(
    (path: Path) => (eventOrValue: any) => {
      // 먼저 값 업데이트
      handleChange(path)(eventOrValue);
      
      // validateOn이 'change'면 즉시 validate
      if (validateOn === 'change' && validationHook) {
        // 값이 업데이트된 후 validate하기 위해 setTimeout 사용
        setTimeout(() => validationHook.validate(path), 0);
      }
    },
    [handleChange, validateOn, validationHook]
  );

  /**
   * blur 이벤트 핸들러 (validation 전용)
   */
  const handleBlur = useCallback(
    (path: Path) => () => {
      if (validateOn === 'blur' && validationHook) {
        validationHook.validate(path);
      }
    },
    [validateOn, validationHook]
  );

  return {
    handleChange: validateOn === 'change' ? handleChangeWithValidation : handleChange,
    handleBlur,
    ...(validationHook || {}),
  };
}
