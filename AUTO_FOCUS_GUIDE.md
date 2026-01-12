# Auto Focus 가이드

validation 실패 시 자동으로 첫 번째 에러 필드에 focus하는 기능입니다.

## 사용법

### 1단계: autoFocus 활성화

```tsx
const { 
  handleChange, 
  fieldRef,  // ref 함수
  validateAll 
} = useValidatedChange(state, setState, {
  validation: { rules: {...} },
  autoFocus: true,  // 이것만 켜면 됨!
});
```

### 2단계: ref 추가

```tsx
<input 
  ref={fieldRef?.(['user', 'email'])}  // 한 줄 추가
  onChange={handleChange(['user', 'email'])}
  onBlur={handleBlur?.(['user', 'email'])}
/>
```

끝! 이제 `validateAll()` 호출 시 자동으로 첫 번째 에러 필드에 focus됩니다.

---

## 완전한 예제

```tsx
import { useState } from 'react';
import { useValidatedChange, validators } from 'sy-funcs';

function SignupForm() {
  const [state, setState] = useState({
    username: '',
    email: '',
    password: '',
  });

  const {
    handleChange,
    handleBlur,
    getError,
    fieldRef,  // ✨ ref 함수
    validateAll,
    isValid,
  } = useValidatedChange(state, setState, {
    validation: {
      rules: {
        'username': [validators.required(), validators.minLength(3)],
        'email': [validators.required(), validators.email()],
        'password': [validators.required(), validators.minLength(8)],
      }
    },
    validateOn: 'blur',
    autoFocus: true,  // ✨ 자동 focus
  });

  const handleSubmit = () => {
    if (!validateAll?.()) {
      // 자동으로 첫 번째 에러 필드에 focus됨!
      return;
    }
    alert('회원가입 성공!');
  };

  return (
    <form>
      <div>
        <label>사용자명</label>
        <input
          ref={fieldRef?.(['username'])}  {/* ✨ ref 추가 */}
          value={state.username}
          onChange={handleChange(['username'])}
          onBlur={handleBlur?.(['username'])}
        />
        {getError?.(['username']) && <span>{getError(['username'])}</span>}
      </div>

      <div>
        <label>이메일</label>
        <input
          ref={fieldRef?.(['email'])}  {/* ✨ ref 추가 */}
          value={state.email}
          onChange={handleChange(['email'])}
          onBlur={handleBlur?.(['email'])}
        />
        {getError?.(['email']) && <span>{getError(['email'])}</span>}
      </div>

      <div>
        <label>비밀번호</label>
        <input
          ref={fieldRef?.(['password'])}  {/* ✨ ref 추가 */}
          type="password"
          value={state.password}
          onChange={handleChange(['password'])}
          onBlur={handleBlur?.(['password'])}
        />
        {getError?.(['password']) && <span>{getError(['password'])}</span>}
      </div>

      <button type="button" onClick={handleSubmit}>
        회원가입
      </button>
    </form>
  );
}
```

---

## 동작 방식

1. 사용자가 "회원가입" 버튼 클릭
2. `validateAll()` 호출
3. 모든 필드 검증
4. 에러가 있으면:
   - 에러 메시지 표시
   - **자동으로 첫 번째 에러 필드에 focus** 🎯
5. 사용자가 바로 수정 가능!

---

## 배열 필드에서 사용

```tsx
{state.items.map((item, index) => (
  <input
    key={index}
    ref={fieldRef?.(['items', index, 'name'])}  // 배열도 가능!
    value={item.name}
    onChange={handleChange(['items', index, 'name'])}
  />
))}
```

---

## 옵션

### autoFocus를 끄려면

```tsx
const { handleChange } = useValidatedChange(state, setState, {
  validation: { rules: {...} },
  autoFocus: false,  // 또는 생략 (기본값)
});

// ref 추가하지 않아도 됨
<input onChange={handleChange(['email'])} />
```

---

## 장점

- ✅ **사용 매우 간단**: ref 한 줄만 추가
- ✅ **헷갈리지 않음**: path가 동일 (`['user', 'email']`)
- ✅ **UX 향상**: 사용자가 바로 수정 가능
- ✅ **선택적**: 원하는 필드에만 ref 추가 가능

---

## 비교

### autoFocus 없이

```tsx
// 😰 사용자가 에러 찾아야 함
if (!validateAll()) {
  // 에러는 있는데 어디에?
  // 스크롤해서 찾아야 함
}
```

### autoFocus 사용

```tsx
// 😍 자동으로 에러 필드에 focus
if (!validateAll()) {
  // 자동으로 첫 번째 에러 필드로 이동!
  // 사용자가 바로 수정 가능
}
```

---

## 추가 예제

### 긴 폼에서 특히 유용

```tsx
function LongForm() {
  // 20개 이상의 필드가 있는 긴 폼
  const { fieldRef, validateAll } = useValidatedChange(state, setState, {
    validation: { rules: {...} },
    autoFocus: true,
  });

  const handleSubmit = () => {
    if (!validateAll()) {
      // 자동으로 스크롤되어 에러 필드로 이동!
      return;
    }
  };

  return (
    <form>
      {/* 수십 개의 필드 */}
      <input ref={fieldRef?.(['field1'])} {...} />
      <input ref={fieldRef?.(['field2'])} {...} />
      {/* ... */}
      <input ref={fieldRef?.(['field50'])} {...} />
    </form>
  );
}
```

---

## 라이선스

MIT License
