import { produce } from 'immer';
import { Path, SetInOptions } from './types';

/**
 * Immer를 사용하여 객체의 깊은 경로에 값을 설정합니다. (불변성 유지)
 * 
 * @example
 * const obj = { user: { name: 'John' } };
 * const newObj = setInImmer(obj, ['user', 'name'], 'Jane');
 * // { user: { name: 'Jane' } }
 */
export function setInImmer<T>(
  base: T,
  path: Path,
  value: any,
  opts?: SetInOptions
): T {
  const createMissing = opts?.createMissing ?? true;
  
  // 빈 경로면 값 자체를 반환
  if (path.length === 0) {
    return value as T;
  }
  
  return produce(base, (draft: any) => {
    let current = draft;
    
    // 마지막 키 전까지 순회하며 경로 생성
    for (let i = 0; i < path.length - 1; i++) {
      const key = path[i];
      const nextKey = path[i + 1];
      
      if (current[key] == null) {
        if (!createMissing) {
          return;
        }
        // 다음 키가 숫자면 배열, 아니면 객체 생성
        current[key] = typeof nextKey === 'number' ? [] : {};
      }
      
      current = current[key];
    }
    
    // 마지막 키에 값 설정
    current[path[path.length - 1]] = value;
  });
}
