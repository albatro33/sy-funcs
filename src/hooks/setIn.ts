import { Path, SetInOptions } from './types';

/**
 * 순수 자바스크립트로 객체의 깊은 경로에 값을 설정합니다. (불변성 유지)
 * 
 * @example
 * const obj = { user: { name: 'John' } };
 * const newObj = setIn(obj, ['user', 'name'], 'Jane');
 * // { user: { name: 'Jane' } }
 */
export function setIn<T>(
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
  
  // 재귀적으로 복사하며 값 설정
  return setInRecursive(base, path, value, 0, createMissing);
}

function setInRecursive(
  obj: any,
  path: Path,
  value: any,
  index: number,
  createMissing: boolean
): any {
  const key = path[index];
  
  // 마지막 키에 도달
  if (index === path.length - 1) {
    if (Array.isArray(obj)) {
      const newArr = [...obj];
      newArr[key as number] = value;
      return newArr;
    } else {
      return { ...obj, [key]: value };
    }
  }
  
  // 중간 경로
  const current = obj?.[key];
  const nextKey = path[index + 1];
  
  // 중간 값이 없을 때
  if (current == null) {
    if (!createMissing) {
      return obj;
    }
    // 다음 키가 숫자면 배열, 아니면 객체 생성
    const newValue = typeof nextKey === 'number' ? [] : {};
    const nested = setInRecursive(newValue, path, value, index + 1, createMissing);
    
    if (Array.isArray(obj)) {
      const newArr = [...obj];
      newArr[key as number] = nested;
      return newArr;
    } else {
      return { ...obj, [key]: nested };
    }
  }
  
  // 재귀적으로 처리
  const nested = setInRecursive(current, path, value, index + 1, createMissing);
  
  if (Array.isArray(obj)) {
    const newArr = [...obj];
    newArr[key as number] = nested;
    return newArr;
  } else {
    return { ...obj, [key]: nested };
  }
}
