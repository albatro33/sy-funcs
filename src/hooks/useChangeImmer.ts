import { useMemo, useRef, useEffect } from 'react';
import { Path, Setter, ValueExtractor, SetInOptions } from './types';
import { setInImmer } from './setInImmer';
import { defaultValueExtractor } from './extractValue';

export interface UseChangeImmerOptions {
  /** 값 추출 함수 (기본: defaultValueExtractor) */
  valueExtractor?: ValueExtractor;
  /** setIn 옵션 */
  setInOptions?: SetInOptions;
}

/**
 * Immer를 사용하여 깊은 경로의 값을 쉽게 업데이트하는 커링 훅
 * 
 * @example
 * const [state, setState] = useState({ user: { name: '', age: 0 } });
 * const handleChange = useChangeImmer(setState);
 * 
 * // 이벤트 핸들러로 사용
 * <input onChange={handleChange(['user', 'name'])} />
 * 
 * // 직접 값 전달
 * handleChange(['user', 'age'])(25);
 */
export function useChangeImmer<T>(
  setter: Setter<T>,
  options?: UseChangeImmerOptions
): (path: Path) => (eventOrValue: any) => void {
  const valueExtractor = options?.valueExtractor ?? defaultValueExtractor;
  const setInOptions = options?.setInOptions;
  
  // 경로별 핸들러 캐시
  const handlersCache = useRef<Map<string, (eventOrValue: any) => void>>(new Map());
  
  // setter가 변경되면 캐시 초기화 (useEffect로 처리)
  const prevSetterRef = useRef<Setter<T> | undefined>(undefined);
  
  useEffect(() => {
    if (prevSetterRef.current !== setter) {
      handlersCache.current.clear();
      prevSetterRef.current = setter;
    }
  });
  
  return useMemo(() => {
    return (path: Path) => {
      const key = JSON.stringify(path);
      
      let handler = handlersCache.current.get(key);
      if (!handler) {
        handler = (eventOrValue: any) => {
          const value = valueExtractor(eventOrValue);
          setter((prevState) => setInImmer(prevState, path, value, setInOptions));
        };
        handlersCache.current.set(key, handler);
      }
      
      return handler;
    };
  }, [setter, valueExtractor, setInOptions]);
}
