# Validation 가이드

`@albatro33/sy-funcs`의 validation 기능은 경로 기반으로 폼 검증을 쉽게 처리할 수 있게 해줍니다.

## 목차

1. [기본 사용법](#기본-사용법)
2. [내장 Validators](#내장-validators)
3. [useValidation](#usevalidation)
4. [useValidatedChange](#usevalidatedchange)
5. [커스텀 Validator](#커스텀-validator)
6. [실전 예제](#실전-예제)

---

## 기본 사용법

### 간단한 예제

```tsx
import { useState } from 'react';
import { useValidatedChange, validators } from '@albatro33/sy-funcs';

function SignupForm() {
  const [state, setState] = useState({
    email: '',
    password: '',
  });

  const { 
    handleChange, 
    handleBlur, 
    getError, 
    fieldRef,  // ref 함수
    validateAll 
  } = useValidatedChange(
    state,
    setState,
    {
      validation: {
        rules: {
          'email': [validators.required(), validators.email()],
          'password': [
            validators.required(),
            validators.minLength(8)
          ],
        }
      },
      validateOn: 'blur',
      autoFocus: true,  // 자동 focus 활성화
    }
  );

  const handleSubmit = () => {
    if (validateAll?.()) {
      alert('제출 성공!');
    } else {
      // 첫 번째 에러 필드로 자동 focus됨!
    }
  };

  return (
    <div>
      <input
        ref={fieldRef?.(['email'])}  // ref 추가
        value={state.email}
        onChange={handleChange(['email'])}
        onBlur={handleBlur?.(['email'])}
      />
      {getError?.(['email']) && <span>{getError(['email'])}</span>}
      
      <button onClick={handleSubmit}>제출</button>
    </div>
  );
}
```

---

## 내장 Validators

### required

필수 입력 검증

```typescript
validators.required('이메일을 입력하세요')
```

### email

이메일 형식 검증

```typescript
validators.email('유효한 이메일 주소를 입력하세요')
```

### min / max

숫자 범위 검증

```typescript
validators.min(18, '18세 이상만 가입 가능합니다')
validators.max(100, '100 이하의 값을 입력하세요')
```

### minLength / maxLength

문자열 길이 검증

```typescript
validators.minLength(8, '최소 8자 이상이어야 합니다')
validators.maxLength(20, '최대 20자까지 입력 가능합니다')
```

### pattern

정규식 검증

```typescript
validators.pattern(/^[0-9]+$/, '숫자만 입력하세요')
validators.pattern(/^[a-zA-Z]+$/, '영문자만 입력하세요')
```

### match

다른 필드와 값 일치 검증

```typescript
validators.match(['password'], '비밀번호가 일치하지 않습니다')
```

### oneOf

허용된 값 중 하나인지 검증

```typescript
validators.oneOf(['male', 'female', 'other'], '유효하지 않은 성별입니다')
```

### url

URL 형식 검증

```typescript
validators.url('유효한 URL을 입력하세요')
```

### number / integer

숫자 검증

```typescript
validators.number('숫자를 입력하세요')
validators.integer('정수를 입력하세요')
```

---

## useValidation

상태에 대한 validation만 필요한 경우 사용합니다.

```tsx
import { useState } from 'react';
import { useValidation, validators } from '@albatro33/sy-funcs';

function MyForm() {
  const [state, setState] = useState({
    user: { email: '', age: 0 }
  });

  const {
    validate,
    validateAll,
    errors,
    getError,
    clearError,
    isValid,
  } = useValidation(state, {
    rules: {
      'user.email': [validators.required(), validators.email()],
      'user.age': [validators.required(), validators.min(18)],
    }
  });

  const handleSubmit = () => {
    if (validateAll()) {
      console.log('검증 통과!', state);
    } else {
      console.log('에러:', errors);
    }
  };

  return (
    <form>
      <input
        value={state.user.email}
        onChange={(e) => setState(prev => ({
          ...prev,
          user: { ...prev.user, email: e.target.value }
        }))}
        onBlur={() => validate(['user', 'email'])}
      />
      {getError(['user', 'email']) && (
        <span>{getError(['user', 'email'])}</span>
      )}
      
      <button type="button" onClick={handleSubmit}>
        제출
      </button>
    </form>
  );
}
```

### API

- `validate(path)` - 특정 필드 검증
- `validateAll()` - 모든 필드 검증
- `getError(path)` - 특정 필드 에러 가져오기
- `clearError(path)` - 특정 필드 에러 제거
- `clearAllErrors()` - 모든 에러 제거
- `hasError(path)` - 특정 필드에 에러가 있는지 확인
- `isValid` - 모든 필드가 유효한지 여부
- `errors` - 모든 에러 객체

---

## Auto Focus

자동 focus 기능을 사용하면 validation 실패 시 첫 번째 에러 필드로 자동 이동합니다.

### 사용법

```tsx
const { 
  handleChange, 
  fieldRef,  // 이것만 추가!
  validateAll 
} = useValidatedChange(state, setState, {
  validation: { rules: {...} },
  autoFocus: true,  // 자동 focus 활성화
});

// ref만 추가하면 끝!
<input 
  ref={fieldRef?.(['user', 'email'])}
  onChange={handleChange(['user', 'email'])}
/>

// validateAll() 호출 시 자동으로 첫 번째 에러 필드에 focus
const handleSubmit = () => {
  if (!validateAll?.()) {
    // 자동으로 focus 됨!
  }
};
```

**장점:**
- ✅ 사용자가 ref 한 줄만 추가
- ✅ path가 같아서 헷갈리지 않음
- ✅ 자동으로 첫 번째 에러 필드에 focus
- ✅ UX 향상

---

## useValidatedChange

`useChange` + `useValidation`이 통합된 훅입니다.

```tsx
import { useState } from 'react';
import { useValidatedChange, validators } from '@albatro33/sy-funcs';

function SignupForm() {
  const [state, setState] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });

  const {
    handleChange,
    handleBlur,
    getError,
    validateAll,
    isValid,
  } = useValidatedChange(state, setState, {
    validation: {
      rules: {
        'email': [validators.required(), validators.email()],
        'password': [validators.required(), validators.minLength(8)],
        'confirmPassword': [
          validators.required(),
          validators.match(['password'], '비밀번호가 일치하지 않습니다')
        ],
      }
    },
    validateOn: 'blur', // 'change' | 'blur' | 'never'
  });

  const handleSubmit = () => {
    if (validateAll?.()) {
      alert('회원가입 성공!');
    }
  };

  return (
    <form>
      <input
        value={state.email}
        onChange={handleChange(['email'])}
        onBlur={handleBlur?.(['email'])}
      />
      {getError?.(['email']) && <span>{getError(['email'])}</span>}

      <input
        type="password"
        value={state.password}
        onChange={handleChange(['password'])}
        onBlur={handleBlur?.(['password'])}
      />
      {getError?.(['password']) && <span>{getError(['password'])}</span>}

      <input
        type="password"
        value={state.confirmPassword}
        onChange={handleChange(['confirmPassword'])}
        onBlur={handleBlur?.(['confirmPassword'])}
      />
      {getError?.(['confirmPassword']) && (
        <span>{getError(['confirmPassword'])}</span>
      )}

      <button type="button" onClick={handleSubmit} disabled={!isValid}>
        회원가입
      </button>
    </form>
  );
}
```

---

## 커스텀 Validator

`validators.custom()`을 사용하거나 직접 함수를 작성할 수 있습니다.

### custom() 사용

```typescript
validators.custom(
  (value) => value.includes('@gmail.com'),
  'Gmail만 사용 가능합니다'
)
```

### 전체 상태 접근

```typescript
validators.custom(
  (value, fullState) => {
    // fullState로 다른 필드 값 접근 가능
    return value !== fullState.oldPassword;
  },
  '이전 비밀번호와 동일할 수 없습니다'
)
```

### 직접 ValidatorFn 작성

```typescript
import { ValidatorFn } from '@albatro33/sy-funcs';

const customValidator: ValidatorFn = (value, fullState) => {
  // 검증 로직
  const valid = /* ... */;
  
  return {
    valid,
    message: valid ? undefined : '에러 메시지'
  };
};

// 사용
{
  rules: {
    'field': [customValidator]
  }
}
```

---

## 실전 예제

### 회원가입 폼

```tsx
import { useState } from 'react';
import { useValidatedChange, validators } from '@albatro33/sy-funcs';

function SignupForm() {
  const [state, setState] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    age: '',
    terms: false,
  });

  const {
    handleChange,
    handleBlur,
    getError,
    validateAll,
    isValid,
    fieldRef,  // ref 함수
  } = useValidatedChange(state, setState, {
    validation: {
      rules: {
        'username': [
          validators.required('사용자명을 입력하세요'),
          validators.minLength(3, '최소 3자 이상'),
          validators.maxLength(20, '최대 20자까지'),
          validators.pattern(/^[a-zA-Z0-9_]+$/, '영문, 숫자, _만 사용 가능'),
        ],
        'email': [
          validators.required('이메일을 입력하세요'),
          validators.email(),
        ],
        'password': [
          validators.required('비밀번호를 입력하세요'),
          validators.minLength(8, '최소 8자 이상'),
          validators.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
            '영문 대/소문자, 숫자를 포함해야 합니다'
          ),
        ],
        'confirmPassword': [
          validators.required('비밀번호 확인을 입력하세요'),
          validators.match(['password'], '비밀번호가 일치하지 않습니다'),
        ],
        'age': [
          validators.required('나이를 입력하세요'),
          validators.integer('정수를 입력하세요'),
          validators.min(18, '18세 이상만 가입 가능'),
          validators.max(120, '유효하지 않은 나이입니다'),
        ],
        'terms': [
          validators.custom(
            (value) => value === true,
            '약관에 동의해주세요'
          ),
        ],
      }
    },
    validateOn: 'blur',
    autoFocus: true,  // 자동 focus 활성화
  });

  const handleSubmit = async () => {
    if (!validateAll?.()) {
      alert('입력 내용을 확인해주세요');
      return;
    }

    try {
      // API 호출
      await fetch('/api/signup', {
        method: 'POST',
        body: JSON.stringify(state),
      });
      alert('회원가입 성공!');
    } catch (error) {
      alert('회원가입 실패');
    }
  };

  return (
    <form>
      <div>
        <label>사용자명</label>
        <input
          ref={fieldRef?.(['username'])}  {/* ref 추가 */}
          value={state.username}
          onChange={handleChange(['username'])}
          onBlur={handleBlur?.(['username'])}
        />
        {getError?.(['username']) && (
          <span className="error">{getError(['username'])}</span>
        )}
      </div>

      <div>
        <label>이메일</label>
        <input
          ref={fieldRef?.(['email'])}  {/* ref 추가 */}
          type="email"
          value={state.email}
          onChange={handleChange(['email'])}
          onBlur={handleBlur?.(['email'])}
        />
        {getError?.(['email']) && (
          <span className="error">{getError(['email'])}</span>
        )}
      </div>

      <div>
        <label>비밀번호</label>
        <input
          type="password"
          value={state.password}
          onChange={handleChange(['password'])}
          onBlur={handleBlur?.(['password'])}
        />
        {getError?.(['password']) && (
          <span className="error">{getError(['password'])}</span>
        )}
      </div>

      <div>
        <label>비밀번호 확인</label>
        <input
          type="password"
          value={state.confirmPassword}
          onChange={handleChange(['confirmPassword'])}
          onBlur={handleBlur?.(['confirmPassword'])}
        />
        {getError?.(['confirmPassword']) && (
          <span className="error">{getError(['confirmPassword'])}</span>
        )}
      </div>

      <div>
        <label>나이</label>
        <input
          type="number"
          value={state.age}
          onChange={handleChange(['age'])}
          onBlur={handleBlur?.(['age'])}
        />
        {getError?.(['age']) && (
          <span className="error">{getError(['age'])}</span>
        )}
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={state.terms}
            onChange={handleChange(['terms'])}
          />
          이용약관에 동의합니다
        </label>
        {getError?.(['terms']) && (
          <span className="error">{getError(['terms'])}</span>
        )}
      </div>

      <button type="button" onClick={handleSubmit} disabled={!isValid}>
        회원가입
      </button>
    </form>
  );
}
```

### 동적 필드 (배열)

```tsx
import { useState } from 'react';
import { useChange, useValidation, validators } from '@albatro33/sy-funcs';

function DynamicForm() {
  const [state, setState] = useState({
    items: [{ name: '', price: '' }]
  });

  const handleChange = useChange(setState);

  // 동적으로 rules 생성
  const rules = state.items.reduce((acc, _, index) => {
    acc[`items.${index}.name`] = [validators.required('이름을 입력하세요')];
    acc[`items.${index}.price`] = [
      validators.required('가격을 입력하세요'),
      validators.number('숫자를 입력하세요'),
      validators.min(0, '0 이상이어야 합니다'),
    ];
    return acc;
  }, {} as Record<string, ValidatorFn[]>);

  const { validate, getError, validateAll } = useValidation(state, { rules });

  const addItem = () => {
    setState(prev => ({
      items: [...prev.items, { name: '', price: '' }]
    }));
  };

  const removeItem = (index: number) => {
    setState(prev => ({
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  return (
    <div>
      {state.items.map((item, index) => (
        <div key={index}>
          <input
            value={item.name}
            onChange={handleChange(['items', index, 'name'])}
            onBlur={() => validate(['items', index, 'name'])}
          />
          {getError(['items', index, 'name']) && (
            <span>{getError(['items', index, 'name'])}</span>
          )}

          <input
            value={item.price}
            onChange={handleChange(['items', index, 'price'])}
            onBlur={() => validate(['items', index, 'price'])}
          />
          {getError(['items', index, 'price']) && (
            <span>{getError(['items', index, 'price'])}</span>
          )}

          <button onClick={() => removeItem(index)}>삭제</button>
        </div>
      ))}

      <button onClick={addItem}>항목 추가</button>
      <button onClick={() => validateAll()}>검증</button>
    </div>
  );
}
```

---

## 팁

### 1. validateOn 설정

```typescript
validateOn: 'change'  // 입력할 때마다 검증 (즉시 피드백)
validateOn: 'blur'    // 포커스를 잃을 때 검증 (권장)
validateOn: 'never'   // 수동으로만 검증 (submit 시에만)
```

### 2. 조건부 validation

```typescript
validators.custom(
  (value, fullState) => {
    // fullState를 사용한 조건부 검증
    if (fullState.type === 'student') {
      return value.includes('ac.kr');
    }
    return true;
  },
  '학생은 학교 이메일을 사용해야 합니다'
)
```

### 3. 비동기 validation

현재는 동기 validation만 지원합니다. 비동기 검증(예: 중복 체크)은 별도로 처리하세요:

```typescript
const [isDuplicate, setIsDuplicate] = useState(false);

const checkDuplicate = async (value: string) => {
  const result = await fetch(`/api/check-duplicate?email=${value}`);
  setIsDuplicate(result.isDuplicate);
};

// onChange에서 debounce를 사용하여 호출
```

---

## 라이선스

MIT License
