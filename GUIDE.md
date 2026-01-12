# @albatro33/sy-funcs 개발 가이드

## 프로젝트 개요

`@albatro33/sy-funcs`는 React에서 깊은 객체/배열 상태를 쉽게 업데이트할 수 있는 커링 기반 훅 라이브러리입니다.

immutable.js의 `setIn` 메서드처럼 편리하게 사용할 수 있으면서도, 외부 의존성 없이 순수 JavaScript로 동작하거나 Immer를 선택적으로 사용할 수 있습니다.

## 프로젝트 구조

```
my-hooks-lib/
├── src/
│   ├── hooks/
│   │   ├── types.ts              # 타입 정의
│   │   ├── extractValue.ts       # 이벤트 값 추출 유틸
│   │   ├── getIn.ts              # 깊은 경로에서 값 가져오기
│   │   ├── setIn.ts              # 순수 JS로 값 설정
│   │   ├── setInImmer.ts         # Immer로 값 설정
│   │   ├── updateIn.ts           # 순수 JS로 값 업데이트
│   │   ├── updateInImmer.ts      # Immer로 값 업데이트
│   │   ├── useChange.ts          # 메인 훅 (순수 JS)
│   │   ├── useChangeImmer.ts     # 메인 훅 (Immer)
│   │   ├── useUpdate.ts          # 업데이트 훅 (순수 JS)
│   │   ├── useUpdateImmer.ts     # 업데이트 훅 (Immer)
│   │   └── index.ts              # 전체 export
│   └── index.ts                  # 패키지 진입점
├── playground/                   # 테스트용 앱
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

## 핵심 개념

### 1. Path (경로)

객체나 배열의 깊은 위치를 나타내는 키의 배열입니다.

```typescript
type PathKey = string | number;
type Path = readonly PathKey[];

// 예시
['user', 'profile', 'name']  // obj.user.profile.name
['todos', 0, 'done']          // obj.todos[0].done
```

### 2. 커링 (Currying)

함수를 단계적으로 호출할 수 있게 하는 패턴입니다.

```typescript
// 일반적인 방식
handleChange(path, event);

// 커링 방식 (재사용성 높음)
const handler = handleChange(path);
// 나중에 사용
<input onChange={handler} />
```

### 3. 값 추출기 (Value Extractor)

이벤트 객체에서 실제 값을 추출하는 함수입니다.

```typescript
type ValueExtractor = (eventOrValue: any) => any;

// 기본 추출기
const defaultValueExtractor = (e: any) => {
  if (e && e.target) {
    if (e.target.type === 'checkbox') return e.target.checked;
    if (e.target.type === 'number') return Number(e.target.value);
    return e.target.value;
  }
  return e; // 이벤트가 아니면 그대로 반환
};
```

## 주요 API

### Hooks

#### useChange

이벤트 핸들러로 바로 사용할 수 있는 커링 훅입니다.

```typescript
function useChange<T>(
  setter: Setter<T>,
  options?: {
    valueExtractor?: ValueExtractor;
    setInOptions?: SetInOptions;
  }
): (path: Path) => (eventOrValue: any) => void;
```

**사용 예:**

```tsx
const [state, setState] = useState({ user: { name: '' } });
const handleChange = useChange(setState);

<input 
  value={state.user.name}
  onChange={handleChange(['user', 'name'])}
/>
```

#### useUpdate

이전 값을 기반으로 업데이트하는 커링 훅입니다.

```typescript
function useUpdate<T>(
  setter: Setter<T>,
  options?: {
    setInOptions?: SetInOptions;
    defaultValue?: any;
  }
): (path: Path) => (updater: (prev: any) => any) => void;
```

**사용 예:**

```tsx
const [state, setState] = useState({ count: 0 });
const handleUpdate = useUpdate(setState);

<button onClick={handleUpdate(['count'])((n) => n + 1)}>
  증가
</button>
```

### Utility Functions

#### setIn

순수 JavaScript로 깊은 경로에 값을 설정합니다 (불변성 유지).

```typescript
function setIn<T>(
  base: T,
  path: Path,
  value: any,
  opts?: SetInOptions
): T;
```

**동작 원리:**

```typescript
const obj = { user: { name: 'John', age: 25 } };
const newObj = setIn(obj, ['user', 'name'], 'Jane');

// newObj = { user: { name: 'Jane', age: 25 } }
// obj는 변경되지 않음 (불변성)
```

#### getIn

깊은 경로에서 값을 가져옵니다.

```typescript
function getIn(
  obj: any,
  path: Path,
  fallback?: any
): any;
```

**사용 예:**

```typescript
const obj = { user: { profile: { name: 'John' } } };

getIn(obj, ['user', 'profile', 'name']); // 'John'
getIn(obj, ['user', 'age'], 0);          // 0 (fallback)
```

## 개발 워크플로우

### 1. 개발 환경 설정

```bash
# 의존성 설치
npm install

# 타입 체크
npm run typecheck

# 빌드 (watch 모드)
npm run dev
```

### 2. Playground에서 테스트

```bash
# playground 실행
npm run playground

# 또는 playground 폴더에서
cd playground
npm run dev
```

### 3. 빌드 및 배포

```bash
# 프로덕션 빌드
npm run build

# npm에 배포
npm publish
```

## 구현 세부사항

### setIn의 불변성 구현

순수 JavaScript로 불변성을 유지하면서 깊은 객체를 업데이트하는 핵심 로직:

```typescript
function setInRecursive(obj, path, value, index, createMissing) {
  const key = path[index];
  
  // 마지막 키
  if (index === path.length - 1) {
    if (Array.isArray(obj)) {
      const newArr = [...obj];
      newArr[key] = value;
      return newArr;
    }
    return { ...obj, [key]: value };
  }
  
  // 중간 경로 - 재귀적으로 처리
  const current = obj?.[key];
  const nested = setInRecursive(current, path, value, index + 1, createMissing);
  
  if (Array.isArray(obj)) {
    const newArr = [...obj];
    newArr[key] = nested;
    return newArr;
  }
  return { ...obj, [key]: nested };
}
```

### Immer vs 순수 JavaScript

**순수 JavaScript (setIn):**
- 장점: 외부 의존성 없음, 가볍고 빠름
- 단점: 매우 깊은 객체에서는 코드가 복잡해질 수 있음

**Immer (setInImmer):**
- 장점: 코드가 간결하고 직관적
- 단점: 외부 라이브러리 필요 (약 13KB)

**선택 기준:**
- 작은 프로젝트: 순수 JavaScript 추천
- 큰 프로젝트, 복잡한 상태: Immer 추천

## 확장 가능성

### 커스텀 값 추출기

특별한 입력 형식을 처리해야 할 때:

```typescript
const customExtractor: ValueExtractor = (e) => {
  // 커스텀 로직
  return processedValue;
};

const handleChange = useChange(setState, {
  valueExtractor: customExtractor
});
```

### 미들웨어 패턴

상태 변경 전후에 로직 추가:

```typescript
const useChangeWithLogging = (setter) => {
  const wrappedSetter = (updater) => {
    setter((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      console.log('State change:', { prev, next });
      return next;
    });
  };
  
  return useChange(wrappedSetter);
};
```

## 성능 최적화

### 1. useMemo 활용

```typescript
const handleChange = useMemo(
  () => useChange(setState),
  [setState]
);
```

### 2. 경로 재사용

```typescript
// ❌ 나쁜 예 - 매번 새 배열 생성
<input onChange={handleChange(['user', 'name'])} />

// ✅ 좋은 예 - 경로 재사용
const userNamePath = ['user', 'name'] as const;
<input onChange={handleChange(userNamePath)} />
```

### 3. 선택적 Immer 사용

```typescript
// 작은 객체: 순수 JS
const handleSimple = useChange(setState);

// 큰 객체: Immer
const handleComplex = useChangeImmer(setComplexState);
```

## 테스트

### 단위 테스트 예시

```typescript
import { setIn, getIn, updateIn } from '@albatro33/sy-funcs';

describe('setIn', () => {
  it('should update nested object', () => {
    const obj = { user: { name: 'John' } };
    const result = setIn(obj, ['user', 'name'], 'Jane');
    
    expect(result.user.name).toBe('Jane');
    expect(obj.user.name).toBe('John'); // 불변성
  });
  
  it('should handle arrays', () => {
    const obj = { items: [1, 2, 3] };
    const result = setIn(obj, ['items', 1], 99);
    
    expect(result.items).toEqual([1, 99, 3]);
    expect(obj.items).toEqual([1, 2, 3]); // 불변성
  });
});
```

## 문제 해결

### Q: "Cannot read property of undefined" 에러

중간 경로가 없을 때 발생합니다.

```typescript
// 자동 생성 활성화 (기본값)
useChange(setState, {
  setInOptions: { createMissing: true }
});

// 또는 기본값 제공
useUpdate(setState, {
  defaultValue: {}
});
```

### Q: 타입 에러 발생

경로를 `as const`로 선언하세요:

```typescript
const path = ['user', 'name'] as const;
handleChange(path);
```

## 기여 가이드

1. 이슈 생성
2. 포크 및 브랜치 생성
3. 코드 작성 및 테스트
4. PR 생성

## 라이선스

MIT License - 자유롭게 사용 가능합니다.
