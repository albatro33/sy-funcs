import { useState, useCallback, useRef } from 'react';
import { Path } from './types';
import { getIn } from './getIn';
import { ValidatorFn } from './validators';

export interface UseValidationOptions {
  rules: Record<string, ValidatorFn[]>;
  validateOn?: 'change' | 'blur' | 'submit';
  autoFocus?: boolean;
}

export interface ValidationErrors {
  [key: string]: string;
}

/**
 * 경로 기반 validation 훅
 * 
 * @example
 * const { validate, validateAll, errors, clearError, hasError } = useValidation(formState, {
 *   rules: {
 *     'user.email': [validators.required(), validators.email()],
 *     'user.age': [validators.required(), validators.min(18)],
 *   }
 * });
 * 
 * // 특정 필드 validate
 * <input onBlur={() => validate(['user', 'email'])} />
 * 
 * // 에러 표시
 * {errors['user.email'] && <span>{errors['user.email']}</span>}
 */
export function useValidation<T>(
  state: T,
  options: UseValidationOptions
) {
  const [errors, setErrors] = useState<ValidationErrors>({});
  const { rules, autoFocus = false } = options;
  
  // state를 ref에 저장하여 의존성 문제 해결
  const stateRef = useRef(state);
  stateRef.current = state;
  
  // rules를 Path 키로 변환한 맵
  const rulesMapRef = useRef<Map<string, ValidatorFn[]>>(new Map());
  
  // 필드별 ref 저장
  const fieldRefsRef = useRef<Map<string, HTMLElement | null>>(new Map());
  
  // rules 초기화
  if (rulesMapRef.current.size === 0) {
    Object.entries(rules).forEach(([pathString, validators]) => {
      rulesMapRef.current.set(pathString, validators);
    });
  }

  /**
   * 특정 경로의 값을 validate
   */
  const validate = useCallback(
    (path: Path): boolean => {
      const key = pathToKey(path);
      const validators = rulesMapRef.current.get(key);
      
      if (!validators || validators.length === 0) {
        return true;
      }

      const value = getIn(stateRef.current, path);
      
      // 모든 validator 실행
      for (const validator of validators) {
        const result = validator(value, stateRef.current);
        if (!result.valid) {
          setErrors((prev) => ({ ...prev, [key]: result.message || '유효하지 않은 값입니다' }));
          return false;
        }
      }
      
      // 모두 통과하면 에러 제거
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
      
      return true;
    },
    []
  );

  /**
   * 모든 필드 validate
   */
  const validateAll = useCallback((): boolean => {
    let allValid = true;
    const newErrors: ValidationErrors = {};
    let firstErrorKey: string | null = null;

    rulesMapRef.current.forEach((validators, key) => {
      const path = keyToPath(key);
      const value = getIn(stateRef.current, path);

      for (const validator of validators) {
        const result = validator(value, stateRef.current);
        if (!result.valid) {
          newErrors[key] = result.message || '유효하지 않은 값입니다';
          if (!firstErrorKey) {
            firstErrorKey = key;
          }
          allValid = false;
          break;
        }
      }
    });

    setErrors(newErrors);
    
    // autoFocus가 켜져있고 에러가 있으면 첫 번째 에러 필드에 focus
    if (autoFocus && firstErrorKey) {
      const element = fieldRefsRef.current.get(firstErrorKey);
      if (element && 'focus' in element && typeof element.focus === 'function') {
        // 약간의 지연을 주어 DOM 업데이트 후 focus
        setTimeout(() => element.focus(), 0);
      }
    }
    
    return allValid;
  }, [autoFocus]);

  /**
   * 특정 경로의 에러 제거
   */
  const clearError = useCallback((path: Path) => {
    const key = pathToKey(path);
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  /**
   * 모든 에러 제거
   */
  const clearAllErrors = useCallback(() => {
    setErrors({});
  }, []);

  /**
   * 특정 경로에 에러가 있는지 확인
   */
  const hasError = useCallback(
    (path: Path): boolean => {
      const key = pathToKey(path);
      return key in errors;
    },
    [errors]
  );

  /**
   * 특정 경로의 에러 메시지 가져오기
   */
  const getError = useCallback(
    (path: Path): string | undefined => {
      const key = pathToKey(path);
      return errors[key];
    },
    [errors]
  );

  /**
   * 필드 ref 생성 함수
   */
  const fieldRef = useCallback((path: Path) => {
    return (element: HTMLElement | null) => {
      const key = pathToKey(path);
      if (element) {
        fieldRefsRef.current.set(key, element);
      } else {
        fieldRefsRef.current.delete(key);
      }
    };
  }, []);

  return {
    validate,
    validateAll,
    errors,
    clearError,
    clearAllErrors,
    hasError,
    getError,
    fieldRef,
    isValid: Object.keys(errors).length === 0,
  };
}

// Helper functions
function pathToKey(path: Path): string {
  return path.join('.');
}

function keyToPath(key: string): Path {
  return key.split('.');
}
