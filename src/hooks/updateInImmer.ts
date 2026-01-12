import { Path, SetInOptions } from './types';
import { getIn } from './getIn';
import { setInImmer } from './setInImmer';

/**
 * Immer를 사용하여 객체의 깊은 경로에 있는 값을 업데이트합니다.
 * 기존 값을 가져와서 updater 함수를 적용한 후 새 값을 설정합니다.
 * 
 * @example
 * const obj = { count: 5 };
 * const newObj = updateInImmer(obj, ['count'], (n) => n + 1);
 * // { count: 6 }
 */
export function updateInImmer<T>(
  base: T,
  path: Path,
  updater: (prev: any) => any,
  defaultValue?: any,
  opts?: SetInOptions
): T {
  const currentValue = getIn(base, path, defaultValue);
  const newValue = updater(currentValue);
  return setInImmer(base, path, newValue, opts);
}
