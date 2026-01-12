import { Path } from './types';

/**
 * 객체의 깊은 경로에서 값을 가져옵니다.
 * 
 * @example
 * const obj = { user: { profile: { name: 'John' } } };
 * getIn(obj, ['user', 'profile', 'name']); // 'John'
 * getIn(obj, ['user', 'age'], 0); // 0 (fallback)
 */
export function getIn(obj: any, path: Path, fallback?: any): any {
  let current = obj;
  
  for (const key of path) {
    if (current == null) {
      return fallback;
    }
    current = current[key];
  }
  
  return current ?? fallback;
}
