# 사용 예제

## 목차

1. [기본 폼 핸들링](#기본-폼-핸들링)
2. [깊은 중첩 객체](#깊은-중첩-객체)
3. [배열 업데이트](#배열-업데이트)
4. [카운터](#카운터)
5. [커스텀 값 추출기](#커스텀-값-추출기)
6. [Immer 사용](#immer-사용)
7. [고급 패턴](#고급-패턴)

---

## 기본 폼 핸들링

가장 기본적인 사용 예제입니다.

```tsx
import { useState } from 'react';
import { useChange } from '@albatro33/sy-funcs';

function BasicForm() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleChange = useChange(setFormData);

  return (
    <form>
      <input
        value={formData.username}
        onChange={handleChange(['username'])}
      />
      <input
        value={formData.email}
        onChange={handleChange(['email'])}
      />
      <input
        type="password"
        value={formData.password}
        onChange={handleChange(['password'])}
      />
    </form>
  );
}
```

---

## 깊은 중첩 객체

여러 단계로 중첩된 객체도 쉽게 업데이트할 수 있습니다.

```tsx
import { useState } from 'react';
import { useChange } from '@albatro33/sy-funcs';

function NestedForm() {
  const [state, setState] = useState({
    company: {
      info: {
        name: '',
        address: {
          street: '',
          city: '',
          zipCode: ''
        }
      },
      employees: {
        count: 0,
        departments: []
      }
    }
  });

  const handleChange = useChange(setState);

  return (
    <div>
      <input
        placeholder="회사명"
        onChange={handleChange(['company', 'info', 'name'])}
      />
      <input
        placeholder="도로명"
        onChange={handleChange(['company', 'info', 'address', 'street'])}
      />
      <input
        placeholder="도시"
        onChange={handleChange(['company', 'info', 'address', 'city'])}
      />
      <input
        placeholder="우편번호"
        onChange={handleChange(['company', 'info', 'address', 'zipCode'])}
      />
      <input
        type="number"
        placeholder="직원 수"
        onChange={handleChange(['company', 'employees', 'count'])}
      />
    </div>
  );
}
```

---

## 배열 업데이트

배열의 특정 인덱스를 쉽게 업데이트할 수 있습니다.

```tsx
import { useState } from 'react';
import { useChange, useUpdate } from '@albatro33/sy-funcs';

function TodoApp() {
  const [state, setState] = useState({
    todos: [
      { id: 1, text: '장보기', done: false, priority: 'high' },
      { id: 2, text: '운동하기', done: false, priority: 'medium' },
      { id: 3, text: '책읽기', done: true, priority: 'low' }
    ]
  });

  const handleChange = useChange(setState);
  const handleUpdate = useUpdate(setState);

  const addTodo = (text: string) => {
    handleUpdate(['todos'])((todos) => [
      ...todos,
      { id: Date.now(), text, done: false, priority: 'medium' }
    ]);
  };

  const removeTodo = (index: number) => {
    handleUpdate(['todos'])((todos) => 
      todos.filter((_, i) => i !== index)
    );
  };

  const toggleTodo = (index: number) => {
    handleUpdate(['todos', index, 'done'])((done) => !done);
  };

  return (
    <div>
      {state.todos.map((todo, index) => (
        <div key={todo.id}>
          <input
            type="checkbox"
            checked={todo.done}
            onChange={handleChange(['todos', index, 'done'])}
          />
          <input
            value={todo.text}
            onChange={handleChange(['todos', index, 'text'])}
          />
          <select
            value={todo.priority}
            onChange={handleChange(['todos', index, 'priority'])}
          >
            <option value="high">높음</option>
            <option value="medium">보통</option>
            <option value="low">낮음</option>
          </select>
          <button onClick={() => removeTodo(index)}>삭제</button>
        </div>
      ))}
      
      <button onClick={() => addTodo('새 할일')}>
        추가
      </button>
    </div>
  );
}
```

---

## 카운터

`useUpdate`를 사용하여 이전 값을 기반으로 업데이트합니다.

```tsx
import { useState } from 'react';
import { useUpdate } from '@albatro33/sy-funcs';

function Counter() {
  const [state, setState] = useState({
    count: 0,
    history: [] as number[]
  });

  const handleUpdate = useUpdate(setState);

  const increment = () => {
    handleUpdate(['count'])((n) => n + 1);
    handleUpdate(['history'])((h) => [...h, state.count + 1]);
  };

  const decrement = () => {
    handleUpdate(['count'])((n) => n - 1);
    handleUpdate(['history'])((h) => [...h, state.count - 1]);
  };

  const reset = () => {
    handleUpdate(['count'])(() => 0);
    handleUpdate(['history'])(() => []);
  };

  const double = () => {
    handleUpdate(['count'])((n) => n * 2);
  };

  return (
    <div>
      <h1>{state.count}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={double}>×2</button>
      <button onClick={reset}>초기화</button>
      
      <div>
        <h3>히스토리</h3>
        <p>{state.history.join(' → ')}</p>
      </div>
    </div>
  );
}
```

---

## 커스텀 값 추출기

특별한 형식의 입력값을 처리해야 할 때 커스텀 추출기를 사용할 수 있습니다.

```tsx
import { useState } from 'react';
import { useChange, ValueExtractor } from '@albatro33/sy-funcs';

// 소문자만 허용하는 추출기
const lowercaseExtractor: ValueExtractor = (e) => {
  if (e && e.target) {
    return e.target.value.toLowerCase();
  }
  return String(e).toLowerCase();
};

// 숫자만 허용하는 추출기
const numericExtractor: ValueExtractor = (e) => {
  const value = e && e.target ? e.target.value : e;
  return value.replace(/[^0-9]/g, '');
};

function CustomExtractorForm() {
  const [state, setState] = useState({
    username: '', // 소문자만
    phone: ''     // 숫자만
  });

  const handleLowercase = useChange(setState, {
    valueExtractor: lowercaseExtractor
  });

  const handleNumeric = useChange(setState, {
    valueExtractor: numericExtractor
  });

  return (
    <div>
      <input
        placeholder="사용자명 (소문자만)"
        value={state.username}
        onChange={handleLowercase(['username'])}
      />
      <input
        placeholder="전화번호 (숫자만)"
        value={state.phone}
        onChange={handleNumeric(['phone'])}
      />
    </div>
  );
}
```

---

## Immer 사용

큰 객체를 다룰 때는 Immer를 사용하면 더 효율적입니다.

```tsx
import { useState } from 'react';
import { useChangeImmer, useUpdateImmer } from '@albatro33/sy-funcs';

function ImmerExample() {
  const [state, setState] = useState({
    users: [
      { id: 1, name: 'John', scores: [90, 85, 88] },
      { id: 2, name: 'Jane', scores: [95, 92, 97] },
    ],
    settings: {
      theme: 'dark',
      notifications: {
        email: true,
        push: false
      }
    }
  });

  // Immer 버전 사용
  const handleChange = useChangeImmer(setState);
  const handleUpdate = useUpdateImmer(setState);

  return (
    <div>
      {state.users.map((user, userIndex) => (
        <div key={user.id}>
          <input
            value={user.name}
            onChange={handleChange(['users', userIndex, 'name'])}
          />
          
          {user.scores.map((score, scoreIndex) => (
            <input
              key={scoreIndex}
              type="number"
              value={score}
              onChange={handleChange(['users', userIndex, 'scores', scoreIndex])}
            />
          ))}
          
          <button
            onClick={handleUpdate(['users', userIndex, 'scores'])((scores) => 
              [...scores, 0]
            )}
          >
            점수 추가
          </button>
        </div>
      ))}
      
      <select
        value={state.settings.theme}
        onChange={handleChange(['settings', 'theme'])}
      >
        <option value="light">라이트</option>
        <option value="dark">다크</option>
      </select>
      
      <input
        type="checkbox"
        checked={state.settings.notifications.email}
        onChange={handleChange(['settings', 'notifications', 'email'])}
      />
    </div>
  );
}
```

---

## 고급 패턴

### 1. 재사용 가능한 핸들러

```tsx
import { useState } from 'react';
import { useChange } from '@albatro33/sy-funcs';

function ReusableHandlers() {
  const [formData, setFormData] = useState({
    user: { name: '', email: '' },
    company: { name: '', address: '' }
  });

  const handleChange = useChange(setFormData);

  // 재사용 가능한 부분 핸들러
  const handleUserChange = (field: string) => handleChange(['user', field]);
  const handleCompanyChange = (field: string) => handleChange(['company', field]);

  return (
    <div>
      <h3>사용자 정보</h3>
      <input onChange={handleUserChange('name')} />
      <input onChange={handleUserChange('email')} />
      
      <h3>회사 정보</h3>
      <input onChange={handleCompanyChange('name')} />
      <input onChange={handleCompanyChange('address')} />
    </div>
  );
}
```

### 2. 동적 경로

```tsx
import { useState } from 'react';
import { useChange } from '@albatro33/sy-funcs';

function DynamicPath() {
  const [state, setState] = useState({
    settings: {
      profile: {},
      privacy: {},
      notifications: {}
    }
  });

  const handleChange = useChange(setState);

  const handleSettingChange = (category: string, field: string) => {
    return handleChange(['settings', category, field]);
  };

  return (
    <div>
      <input onChange={handleSettingChange('profile', 'displayName')} />
      <input onChange={handleSettingChange('privacy', 'visibility')} />
      <input onChange={handleSettingChange('notifications', 'frequency')} />
    </div>
  );
}
```

### 3. 유틸리티 함수와 함께 사용

```tsx
import { useState } from 'react';
import { useChange, setIn, getIn } from '@albatro33/sy-funcs';

function CombinedExample() {
  const [state, setState] = useState({
    user: { name: 'John', age: 25 }
  });

  const handleChange = useChange(setState);

  // 직접 setIn 사용
  const setAge30 = () => {
    const newState = setIn(state, ['user', 'age'], 30);
    setState(newState);
  };

  // getIn으로 값 읽기
  const currentAge = getIn(state, ['user', 'age'], 0);

  return (
    <div>
      <input onChange={handleChange(['user', 'name'])} />
      <input onChange={handleChange(['user', 'age'])} />
      <button onClick={setAge30}>30세로 설정</button>
      <p>현재 나이: {currentAge}</p>
    </div>
  );
}
```

---

## 팁

1. **성능 최적화**: 큰 객체를 다룰 때는 `useChangeImmer`를 사용하세요.
2. **타입 안전성**: TypeScript와 함께 사용하면 경로의 타입 안전성을 보장받을 수 있습니다.
3. **디버깅**: 상태 변경을 추적하려면 커스텀 setter를 만들어 로깅을 추가하세요.
4. **재사용**: 자주 사용하는 패턴은 커스텀 훅으로 추상화하세요.
