import { Path } from './types';

export type ValidationResult = {
  valid: boolean;
  message?: string;
};

export type ValidatorFn = (value: any, fullState?: any) => ValidationResult;

export type ValidationRule = {
  path: Path;
  validators: ValidatorFn[];
  validateOn?: 'change' | 'blur' | 'submit';
};

// 기본 validators
export const validators = {
  required: (message = '필수 항목입니다'): ValidatorFn => (value) => {
    const valid = value !== null && value !== undefined && value !== '';
    return { valid, message: valid ? undefined : message };
  },

  email: (message = '유효한 이메일 주소를 입력하세요'): ValidatorFn => (value) => {
    if (!value) return { valid: true }; // empty는 required로 체크
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const valid = emailRegex.test(value);
    return { valid, message: valid ? undefined : message };
  },

  min: (minValue: number, message?: string): ValidatorFn => (value) => {
    if (value === null || value === undefined || value === '') return { valid: true };
    const numValue = Number(value);
    const valid = !isNaN(numValue) && numValue >= minValue;
    return {
      valid,
      message: valid ? undefined : message || `${minValue} 이상이어야 합니다`,
    };
  },

  max: (maxValue: number, message?: string): ValidatorFn => (value) => {
    if (value === null || value === undefined || value === '') return { valid: true };
    const numValue = Number(value);
    const valid = !isNaN(numValue) && numValue <= maxValue;
    return {
      valid,
      message: valid ? undefined : message || `${maxValue} 이하여야 합니다`,
    };
  },

  minLength: (minLen: number, message?: string): ValidatorFn => (value) => {
    if (!value) return { valid: true };
    const valid = String(value).length >= minLen;
    return {
      valid,
      message: valid ? undefined : message || `최소 ${minLen}자 이상이어야 합니다`,
    };
  },

  maxLength: (maxLen: number, message?: string): ValidatorFn => (value) => {
    if (!value) return { valid: true };
    const valid = String(value).length <= maxLen;
    return {
      valid,
      message: valid ? undefined : message || `최대 ${maxLen}자까지 입력 가능합니다`,
    };
  },

  pattern: (regex: RegExp, message = '유효하지 않은 형식입니다'): ValidatorFn => (value) => {
    if (!value) return { valid: true };
    const valid = regex.test(String(value));
    return { valid, message: valid ? undefined : message };
  },

  custom: (
    fn: (value: any, fullState?: any) => boolean,
    message = '유효하지 않은 값입니다'
  ): ValidatorFn => (value, fullState) => {
    const valid = fn(value, fullState);
    return { valid, message: valid ? undefined : message };
  },

  match: (otherPath: Path, message = '값이 일치하지 않습니다'): ValidatorFn => (
    value,
    fullState
  ) => {
    if (!fullState) return { valid: true };
    
    // otherPath의 값 가져오기
    let otherValue = fullState;
    for (const key of otherPath) {
      if (otherValue == null) break;
      otherValue = otherValue[key];
    }
    
    const valid = value === otherValue;
    return { valid, message: valid ? undefined : message };
  },

  oneOf: (allowedValues: any[], message?: string): ValidatorFn => (value) => {
    if (value === null || value === undefined || value === '') return { valid: true };
    const valid = allowedValues.includes(value);
    return {
      valid,
      message: valid ? undefined : message || `허용된 값: ${allowedValues.join(', ')}`,
    };
  },

  url: (message = '유효한 URL을 입력하세요'): ValidatorFn => (value) => {
    if (!value) return { valid: true };
    try {
      new URL(value);
      return { valid: true };
    } catch {
      return { valid: false, message };
    }
  },

  number: (message = '숫자를 입력하세요'): ValidatorFn => (value) => {
    if (value === null || value === undefined || value === '') return { valid: true };
    const valid = !isNaN(Number(value));
    return { valid, message: valid ? undefined : message };
  },

  integer: (message = '정수를 입력하세요'): ValidatorFn => (value) => {
    if (value === null || value === undefined || value === '') return { valid: true };
    const num = Number(value);
    const valid = !isNaN(num) && Number.isInteger(num);
    return { valid, message: valid ? undefined : message };
  },
};
