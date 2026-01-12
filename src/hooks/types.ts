export type PathKey = string | number;
export type Path = readonly PathKey[];

export type ValueExtractor = (eventOrValue: any) => any;

export interface SetInOptions {
  /** 경로의 중간 객체가 없을 때 자동으로 생성할지 여부 (기본값: true) */
  createMissing?: boolean;
}

export type Setter<T> = (updater: T | ((prev: T) => T)) => void;
