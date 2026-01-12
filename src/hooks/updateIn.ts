import { Path, SetInOptions } from './types';
import { getIn } from './getIn';
import { setIn } from './setIn';

/**
 * 순수 자바스크립트로 객체의 깊은 경로에 있는 값을 업데이트합니다.
 * 기존 값을 가져와서 updater 함수를 적용한 후 새 값을 설정합니다.
 * 
 * @example
 * const obj = { count: 5 };
 * const newObj = updateIn(obj, ['count'], (n) => n + 1);
 * // { count: 6 }
 */
export function updateIn<T>(
  base: T,
  path: Path,
  updater: (prev: any) => any,
  defaultValue?: any,
  opts?: SetInOptions
): T {
  const currentValue = getIn(base, path, defaultValue);
  const newValue = updater(currentValue);
  return setIn(base, path, newValue, opts);
}
