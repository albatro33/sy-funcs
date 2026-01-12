# 빠른 시작 가이드

## 5분 안에 시작하기

### 1. 설치

```bash
npm install @albatro33/sy-funcs
```

Immer를 사용하려면:

```bash
npm install @albatro33/sy-funcs immer
```

### 2. 첫 번째 예제

```tsx
import { useState } from 'react';
import { useChange } from '@albatro33/sy-funcs';

function App() {
  const [user, setUser] = useState({
    name: '',
    email: ''
  });

  const handleChange = useChange(setUser);

  return (
    <div>
      <input 
        placeholder="이름"
        value={user.name}
        onChange={handleChange(['name'])}
      />
      <input 
        placeholder="이메일"
        value={user.email}
        onChange={handleChange(['email'])}
      />
    </div>
  );
}
```

끝! 이제 깊은 객체도 쉽게 업데이트할 수 있습니다.

---

## 실전 예제

### 중첩 객체

```tsx
const [state, setState] = useState({
  user: {
    profile: {
      name: '',
      age: 0
    }
  }
});

const handleChange = useChange(setState);

<input onChange={handleChange(['user', 'profile', 'name'])} />
<input onChange={handleChange(['user', 'profile', 'age'])} />
```

### 배열 다루기

```tsx
const [state, setState] = useState({
  todos: [
    { text: '할일 1', done: false },
    { text: '할일 2', done: false }
  ]
});

const handleChange = useChange(setState);

{state.todos.map((todo, i) => (
  <div key={i}>
    <input
      type="checkbox"
      checked={todo.done}
      onChange={handleChange(['todos', i, 'done'])}
    />
    <input
      value={todo.text}
      onChange={handleChange(['todos', i, 'text'])}
    />
  </div>
))}
```

### 카운터

```tsx
const [state, setState] = useState({ count: 0 });
const handleUpdate = useUpdate(setState);

<button onClick={handleUpdate(['count'])((n) => n + 1)}>
  +1
</button>
<button onClick={handleUpdate(['count'])((n) => n * 2)}>
  ×2
</button>
```

---

## 주요 API

### useChange - 이벤트 핸들러용

```tsx
const handleChange = useChange(setState);
// 사용: onChange={handleChange(['path', 'to', 'value'])}
```

### useUpdate - 값 변환용

```tsx
const handleUpdate = useUpdate(setState);
// 사용: onClick={handleUpdate(['count'])((n) => n + 1)}
```

### useChangeImmer / useUpdateImmer - Immer 버전

```tsx
import { useChangeImmer } from '@albatro33/sy-funcs';
const handleChange = useChangeImmer(setState);
```

---

## Before vs After

### Before (기존 방식)

```tsx
// 😰 복잡하고 읽기 어려움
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

const handleAgeChange = (e) => {
  setState(prev => ({
    ...prev,
    user: {
      ...prev.user,
      profile: {
        ...prev.user.profile,
        age: Number(e.target.value)
      }
    }
  }));
};
```

### After (@albatro33/sy-funcs)

```tsx
// 😍 간단하고 명확함
const handleChange = useChange(setState);

<input onChange={handleChange(['user', 'profile', 'name'])} />
<input onChange={handleChange(['user', 'profile', 'age'])} />
```

---

## 다음 단계

- 📚 [전체 문서 보기](./README.md)
- 🎯 [더 많은 예제](./EXAMPLES.md)
- 🔧 [개발 가이드](./GUIDE.md)
- 🎮 [Playground 실행하기](./playground)

---

## 자주 묻는 질문

**Q: Immer 없이 사용할 수 있나요?**  
A: 네! 기본적으로 순수 JavaScript로 동작합니다. Immer는 선택사항입니다.

**Q: TypeScript를 지원하나요?**  
A: 네! 완전한 타입 정의를 제공합니다.

**Q: 성능은 어떤가요?**  
A: 작은 객체는 순수 JS가 빠르고, 큰 객체는 Immer가 효율적입니다.

**Q: 어떤 프로젝트에 적합한가요?**  
A: 폼이 많은 앱, 중첩된 상태가 많은 앱, 복잡한 상태 관리가 필요한 모든 React 프로젝트에 적합합니다.

---

Happy coding! 🚀
