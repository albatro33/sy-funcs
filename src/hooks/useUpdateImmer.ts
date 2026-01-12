import { useMemo, useRef, useEffect } from 'react';
import { Path, Setter, SetInOptions } from './types';
import { updateInImmer } from './updateInImmer';

export interface UseUpdateImmerOptions {
  /** setIn 옵션 */
  setInOptions?: SetInOptions;
  /** 기본값 */
  defaultValue?: any;
}

/**
 * Immer를 사용하여 깊은 경로의 값을 업데이트하는 커링 훅
 * 기존 값을 기반으로 새 값을 계산할 때 유용합니다.
 * 
 * @example
 * const [state, setState] = useState({ count: 0 });
 * const handleUpdate = useUpdateImmer(setState);
 * 
 * // 카운터 증가
 * <button onClick={handleUpdate(['count'])((n) => n + 1)}>+</button>
 */
export function useUpdateImmer<T>(
  setter: Setter<T>,
  options?: UseUpdateImmerOptions
): (path: Path) => (updater: (prev: any) => any) => void {
  const setInOptions = options?.setInOptions;
  const defaultValue = options?.defaultValue;
  
  // 경로별 핸들러 캐시
  const handlersCache = useRef<Map<string, (updater: (prev: any) => any) => void>>(new Map());
  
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
        handler = (updater: (prev: any) => any) => {
          setter((prevState) => updateInImmer(prevState, path, updater, defaultValue, setInOptions));
        };
        handlersCache.current.set(key, handler);
      }
      
      return handler;
    };
  }, [setter, defaultValue, setInOptions]);
}
