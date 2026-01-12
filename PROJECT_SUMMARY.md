# @albatro33/sy-funcs 프로젝트 요약

## 프로젝트 완료 ✅

immutable.js의 `setIn` 같은 편리함을 제공하는 커링 기반 React 상태 업데이트 + Validation 훅 라이브러리가 완성되었습니다!

**버전: 1.1.0**

---

## 📦 생성된 파일들

### 핵심 코드 (src/hooks/)

| 파일 | 설명 |
|------|------|
| `types.ts` | 타입 정의 (Path, Setter, ValueExtractor 등) |
| `extractValue.ts` | React 이벤트에서 값 추출 |
| `getIn.ts` | 깊은 경로에서 값 가져오기 |
| `setIn.ts` | 순수 JS로 값 설정 (불변성 유지) |
| `setInImmer.ts` | Immer로 값 설정 |
| `updateIn.ts` | 순수 JS로 값 업데이트 |
| `updateInImmer.ts` | Immer로 값 업데이트 |
| `useChange.ts` | 메인 훅 - 이벤트 핸들러용 (순수 JS) |
| `useChangeImmer.ts` | 메인 훅 - 이벤트 핸들러용 (Immer) |
| `useUpdate.ts` | 업데이트 훅 - 값 변환용 (순수 JS) |
| `useUpdateImmer.ts` | 업데이트 훅 - 값 변환용 (Immer) |
| **`validators.ts`** | **14개 내장 validator 함수** |
| **`useValidation.ts`** | **경로 기반 validation 훅** |
| **`useValidatedChange.ts`** | **validation 통합 훅** |
| `index.ts` | 전체 export |

### 문서

| 파일 | 설명 |
|------|------|
| `README.md` | 메인 문서 - 설치, 사용법, API 레퍼런스 |
| `QUICKSTART.md` | 5분 빠른 시작 가이드 |
| `EXAMPLES.md` | 다양한 사용 예제 모음 |
| `GUIDE.md` | 상세 개발 가이드 및 내부 구조 설명 |
| `PROJECT_SUMMARY.md` | 이 파일 - 프로젝트 요약 |

### Playground

| 파일 | 설명 |
|------|------|
| `playground/src/App.tsx` | 대화형 데모 앱 |
| `playground/package.json` | Playground 설정 |

---

## 🎯 주요 기능

### 1. 커링 기반 API

```tsx
const handleChange = useChange(setState);
<input onChange={handleChange(['user', 'name'])} />
```

### 2. 깊은 경로 지원

```tsx
// 3단계 중첩도 간단하게
handleChange(['user', 'profile', 'address', 'city'])
```

### 3. 배열 업데이트

```tsx
// 배열의 특정 인덱스
handleChange(['todos', 0, 'done'])
```

### 4. 이전 값 기반 업데이트

```tsx
const handleUpdate = useUpdate(setState);
<button onClick={handleUpdate(['count'])((n) => n + 1)}>+</button>
```

### 5. 순수 JS & Immer 선택

```tsx
// 순수 JavaScript
import { useChange } from '@albatro33/sy-funcs';

// Immer 사용
import { useChangeImmer } from '@albatro33/sy-funcs';
```

---

## 📊 Export 목록

### React Hooks

**상태 업데이트:**
- `useChange` - 이벤트 핸들러용 (순수 JS)
- `useChangeImmer` - 이벤트 핸들러용 (Immer)
- `useUpdate` - 값 업데이트용 (순수 JS)
- `useUpdateImmer` - 값 업데이트용 (Immer)

**Validation:**
- `useValidation` - 순수 validation 훅
- `useValidatedChange` - validation 통합 훅
- `validators` - 14개 내장 validator

### Utility Functions

- `setIn` - 순수 JS로 값 설정
- `setInImmer` - Immer로 값 설정
- `getIn` - 값 가져오기
- `updateIn` - 순수 JS로 값 업데이트
- `updateInImmer` - Immer로 값 업데이트
- `defaultValueExtractor` - 기본 값 추출 함수

### Types

- `Path` - 경로 타입
- `PathKey` - 경로 키 타입
- `Setter` - setState 타입
- `ValueExtractor` - 값 추출 함수 타입
- `SetInOptions` - setIn 옵션 타입
- `UseChangeOptions` - useChange 옵션 타입
- `UseChangeImmerOptions` - useChangeImmer 옵션 타입
- `UseUpdateOptions` - useUpdate 옵션 타입
- `UseUpdateImmerOptions` - useUpdateImmer 옵션 타입

---

## 🚀 사용 예제

### 기본 폼

```tsx
const [user, setUser] = useState({ name: '', email: '' });
const handleChange = useChange(setUser);

<input onChange={handleChange(['name'])} />
<input onChange={handleChange(['email'])} />
```

### 중첩 객체

```tsx
const [state, setState] = useState({
  user: { profile: { name: '', age: 0 } }
});
const handleChange = useChange(setState);

<input onChange={handleChange(['user', 'profile', 'name'])} />
```

### 배열

```tsx
const [state, setState] = useState({
  todos: [{ text: '', done: false }]
});
const handleChange = useChange(setState);

{state.todos.map((todo, i) => (
  <input 
    key={i}
    onChange={handleChange(['todos', i, 'text'])} 
  />
))}
```

### 카운터

```tsx
const [state, setState] = useState({ count: 0 });
const handleUpdate = useUpdate(setState);

<button onClick={handleUpdate(['count'])((n) => n + 1)}>+</button>
```

---

## 📈 코드 비교

### Before (기존 방식)

```tsx
const handleNameChange = (e) => {
  setState(prev => ({
    ...prev,
    user: {
      ...prev.user,
      profile: {
        ...prev.user.profile,
        name: e.target.value
      }
    }
  }));
};
```

**문제점:**
- 😰 너무 복잡하고 반복적
- 😰 실수하기 쉬움
- 😰 읽기 어려움
- 😰 재사용 불가능

### After (@albatro33/sy-funcs)

```tsx
const handleChange = useChange(setState);

<input onChange={handleChange(['user', 'profile', 'name'])} />
```

**장점:**
- ✅ 간결하고 명확
- ✅ 실수 방지
- ✅ 읽기 쉬움
- ✅ 재사용 가능
- ✅ 타입 안전

---

## 🏗️ 기술 스택

- **언어**: TypeScript
- **빌드 도구**: tsup
- **선택적 의존성**: immer (peer dependency)
- **개발 도구**: 
  - Vite (playground)
  - React 18
  - npm

---

## 📝 개발 명령어

```bash
# 타입 체크
npm run typecheck

# 빌드 (watch 모드)
npm run dev

# 프로덕션 빌드
npm run build

# Playground 실행
npm run playground
```

---

## 🎮 Playground 테스트

Playground에는 3가지 주요 예제가 포함되어 있습니다:

1. **폼 예제** - 중첩 객체 업데이트
2. **할일 목록** - 배열 CRUD 작업
3. **카운터** - 값 변환 및 업데이트

실행 방법:

```bash
npm run playground
```

브라우저에서 `http://localhost:5173` 열기

---

## 📦 빌드 결과

```
dist/
├── index.js        (CJS, 4.94 KB)
├── index.mjs       (ESM, 4.71 KB)
├── index.d.ts      (Types, 4.46 KB)
└── index.d.mts     (Types ESM, 4.46 KB)
```

매우 가볍고 효율적! 🎉

---

## 🔄 다음 단계

### 배포

```bash
# npm에 배포
npm publish
```

### 프로젝트에서 사용

```bash
# 설치
npm install @albatro33/sy-funcs

# 사용
import { useChange } from '@albatro33/sy-funcs';
```

---

## ✨ 특징 요약

| 특징 | 설명 |
|------|------|
| 🎯 커링 문법 | 함수 재사용성 극대화 |
| 📦 가벼움 | 약 5KB (gzip 전) |
| 🔧 순수 JS | 외부 의존성 없음 (Immer는 선택) |
| 💪 TypeScript | 완전한 타입 지원 |
| ⚡ 빠름 | 최적화된 성능 |
| 📖 문서화 | 완벽한 문서 및 예제 |
| 🎮 Playground | 대화형 데모 제공 |
| 🧪 테스트 가능 | 순수 함수 기반 설계 |

---

## 💡 핵심 가치

1. **생산성 향상**: 반복적인 코드 제거
2. **실수 방지**: 간단하고 명확한 API
3. **유연성**: 순수 JS 또는 Immer 선택 가능
4. **타입 안전**: TypeScript 완벽 지원
5. **학습 곡선**: 5분이면 시작 가능

---

## 🎉 완료!

모든 기능이 구현되었고, 문서화도 완료되었습니다.

이제 프로젝트에서 바로 사용할 수 있습니다! 🚀

**시작하기:**
1. `npm install @albatro33/sy-funcs`
2. `import { useChange } from '@albatro33/sy-funcs'`
3. 즐기세요! 😄
