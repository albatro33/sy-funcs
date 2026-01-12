import { ValueExtractor } from './types';

/**
 * 이벤트 또는 값에서 실제 값을 추출합니다.
 * React의 이벤트 객체를 자동으로 처리합니다.
 */
export const defaultValueExtractor: ValueExtractor = (eventOrValue: any) => {
  // 이벤트 객체인 경우
  if (eventOrValue && eventOrValue.target) {
    const target = eventOrValue.target;
    
    // 체크박스
    if (target.type === 'checkbox') {
      return target.checked;
    }
    
    // 숫자 입력
    if (target.type === 'number') {
      return target.value === '' ? '' : Number(target.value);
    }
    
    // 파일 입력
    if (target.type === 'file') {
      return target.files;
    }
    
    // 기본 (text, textarea, select 등)
    return target.value;
  }
  
  // 이벤트가 아닌 일반 값
  return eventOrValue;
};
