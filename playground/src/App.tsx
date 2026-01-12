import { useState } from 'react';
import { useChange, useUpdate, useValidatedChange, validators } from 'sy-funcs';

function App() {
  const [formState, setFormState] = useState({
    user: { name: '', profile: { age: 0, email: '', bio: '' } }
  });

  const [todoState, setTodoState] = useState({
    todos: [
      { id: 1, text: '할일 1', done: false },
      { id: 2, text: '할일 2', done: false }
    ]
  });

  const [counterState, setCounterState] = useState({ count: 0, step: 1 });

  const [validationState, setValidationState] = useState({
    user: { email: '', password: '', confirmPassword: '', age: '' }
  });

  const {
    handleChange: handleValidatedChange,
    handleBlur,
    errors,
    getError,
    validateAll,
    isValid,
    fieldRef,
  } = useValidatedChange(validationState, setValidationState, {
    validation: {
      rules: {
        'user.email': [validators.required('이메일을 입력하세요'), validators.email()],
        'user.password': [validators.required('비밀번호를 입력하세요'), validators.minLength(8)],
        'user.confirmPassword': [validators.required(), validators.match(['user', 'password'])],
        'user.age': [validators.required(), validators.number(), validators.min(18)],
      },
    },
    validateOn: 'blur',
    autoFocus: true,
  });

  const handleFormChange = useChange(setFormState);
  const handleTodoChange = useChange(setTodoState);
  const handleTodoUpdate = useUpdate(setTodoState);
  const handleCounterChange = useChange(setCounterState);
  const handleCounterUpdate = useUpdate(setCounterState);

  const addTodo = () => {
    handleTodoUpdate(['todos'])((prev) => [...prev, { id: Date.now(), text: '새 할일', done: false }]);
  };

  const removeTodo = (index: number) => {
    handleTodoUpdate(['todos'])((prev: any[]) => prev.filter((_: any, i: number) => i !== index));
  };

  return (
    <div className="container">
      <h1>🧪 sy-funcs Playground</h1>
      <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>커링 기반 상태 업데이트 훅 라이브러리</p>

      {/* ============ 폼 예제 ============ */}
      <h2>📝 폼 예제 (useChange)</h2>
      <div className="card">
        <h3>깊은 객체 업데이트</h3>
        <p>중첩된 객체의 값을 쉽게 업데이트할 수 있습니다</p>
        
        <div className="mt-4">
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8' }}>이름:</label>
            <input type="text" placeholder="이름을 입력하세요" value={formState.user.name} onChange={handleFormChange(['user', 'name'])} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8' }}>나이:</label>
            <input type="number" placeholder="나이를 입력하세요" value={formState.user.profile.age} onChange={handleFormChange(['user', 'profile', 'age'])} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8' }}>이메일:</label>
            <input type="email" placeholder="이메일을 입력하세요" value={formState.user.profile.email} onChange={handleFormChange(['user', 'profile', 'email'])} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8' }}>소개:</label>
            <textarea placeholder="자기소개를 입력하세요" value={formState.user.profile.bio} onChange={handleFormChange(['user', 'profile', 'bio'])} rows={3} style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #334155', background: '#1e293b', color: '#fff' }} />
          </div>
          <div className="value-display mt-2">
            <strong>현재 상태:</strong>
            <pre style={{ marginTop: '0.5rem', padding: '1rem', background: '#0f172a', borderRadius: '6px', overflow: 'auto' }}>
              {JSON.stringify(formState, null, 2)}
            </pre>
          </div>
        </div>
      </div>

      <details style={{ marginTop: '1rem', marginBottom: '2rem', background: '#0a0e27', borderLeft: '4px solid #a78bfa', borderRadius: '6px', overflow: 'hidden' }}>
        <summary style={{ padding: '1rem 1.5rem', fontWeight: 'bold', color: '#a78bfa', cursor: 'pointer', background: '#0f1629' }}>
          📝 전체 코드 보기 (클릭하여 펼치기)
        </summary>
        <pre style={{ padding: '1.5rem', background: '#0a0e27', overflow: 'auto', fontSize: '0.875rem', margin: 0, borderTop: '1px solid #1e293b', lineHeight: '1.6' }} dangerouslySetInnerHTML={{ __html: `<span style="color: #c792ea">import</span> { useState } <span style="color: #c792ea">from</span> <span style="color: #c3e88d">'react'</span>;
<span style="color: #c792ea">import</span> { useChange } <span style="color: #c792ea">from</span> <span style="color: #c3e88d">'sy-funcs'</span>;

<span style="color: #c792ea">function</span> <span style="color: #82aaff">UserForm</span>() {
  <span style="color: #697098">// 1. 상태 정의</span>
  <span style="color: #c792ea">const</span> [formState, setFormState] = <span style="color: #82aaff">useState</span>({
    user: { name: <span style="color: #c3e88d">''</span>, profile: { age: <span style="color: #f78c6c">0</span>, email: <span style="color: #c3e88d">''</span>, bio: <span style="color: #c3e88d">''</span> } }
  });

  <span style="color: #697098">// 2. useChange 훅 생성 (한 번만!)</span>
  <span style="color: #c792ea">const</span> handleFormChange = <span style="color: #82aaff">useChange</span>(setFormState);

  <span style="color: #697098">// 3. 사용 - 경로만 지정하면 끝!</span>
  <span style="color: #c792ea">return</span> (
    &lt;<span style="color: #f07178">div</span>&gt;
      &lt;<span style="color: #f07178">input</span> <span style="color: #c792ea">value</span>={formState.user.name} <span style="color: #c792ea">onChange</span>={handleFormChange([<span style="color: #c3e88d">'user'</span>, <span style="color: #c3e88d">'name'</span>])} /&gt;
      &lt;<span style="color: #f07178">input</span> <span style="color: #c792ea">type</span>=<span style="color: #c3e88d">"number"</span> <span style="color: #c792ea">value</span>={formState.user.profile.age} <span style="color: #c792ea">onChange</span>={handleFormChange([<span style="color: #c3e88d">'user'</span>, <span style="color: #c3e88d">'profile'</span>, <span style="color: #c3e88d">'age'</span>])} /&gt;
      &lt;<span style="color: #f07178">input</span> <span style="color: #c792ea">value</span>={formState.user.profile.email} <span style="color: #c792ea">onChange</span>={handleFormChange([<span style="color: #c3e88d">'user'</span>, <span style="color: #c3e88d">'profile'</span>, <span style="color: #c3e88d">'email'</span>])} /&gt;
      &lt;<span style="color: #f07178">textarea</span> <span style="color: #c792ea">value</span>={formState.user.profile.bio} <span style="color: #c792ea">onChange</span>={handleFormChange([<span style="color: #c3e88d">'user'</span>, <span style="color: #c3e88d">'profile'</span>, <span style="color: #c3e88d">'bio'</span>])} /&gt;
    &lt;/<span style="color: #f07178">div</span>&gt;
  );
}` }} />
      </details>

      {/* ============ 할일 목록 예제 ============ */}
      <h2>✅ 할일 목록 (useChange + useUpdate)</h2>
      <div className="card">
        <h3>배열 업데이트</h3>
        <p>배열의 특정 항목을 쉽게 업데이트하거나 추가/삭제할 수 있습니다</p>
        
        <div className="mt-4">
          {todoState.todos.map((todo, index) => (
            <div key={todo.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', padding: '0.75rem', background: '#1e293b', borderRadius: '6px' }}>
              <input type="checkbox" checked={todo.done} onChange={handleTodoChange(['todos', index, 'done'])} style={{ cursor: 'pointer' }} />
              <input type="text" value={todo.text} onChange={handleTodoChange(['todos', index, 'text'])} style={{ flex: 1, textDecoration: todo.done ? 'line-through' : 'none', opacity: todo.done ? 0.5 : 1 }} />
              <button onClick={() => removeTodo(index)} style={{ padding: '0.25rem 0.75rem', background: '#ef4444', border: 'none', borderRadius: '4px', color: '#fff', cursor: 'pointer' }}>삭제</button>
            </div>
          ))}
          <button onClick={addTodo} style={{ marginTop: '1rem', width: '100%' }}>➕ 할일 추가</button>
          <div className="value-display mt-2">
            <strong>현재 상태:</strong>
            <pre style={{ marginTop: '0.5rem', padding: '1rem', background: '#0f172a', borderRadius: '6px', overflow: 'auto' }}>
              {JSON.stringify(todoState, null, 2)}
            </pre>
          </div>
        </div>
      </div>

      <details style={{ marginTop: '1rem', marginBottom: '2rem', background: '#0a0e27', borderLeft: '4px solid #82aaff', borderRadius: '6px', overflow: 'hidden' }}>
        <summary style={{ padding: '1rem 1.5rem', fontWeight: 'bold', color: '#82aaff', cursor: 'pointer', background: '#0f1629' }}>
          ✅ 전체 코드 보기 (클릭하여 펼치기)
        </summary>
        <pre style={{ padding: '1.5rem', background: '#0a0e27', overflow: 'auto', fontSize: '0.875rem', margin: 0, borderTop: '1px solid #1e293b', lineHeight: '1.6' }} dangerouslySetInnerHTML={{ __html: `<span style="color: #c792ea">import</span> { useState } <span style="color: #c792ea">from</span> <span style="color: #c3e88d">'react'</span>;
<span style="color: #c792ea">import</span> { useChange, useUpdate } <span style="color: #c792ea">from</span> <span style="color: #c3e88d">'sy-funcs'</span>;

<span style="color: #c792ea">function</span> <span style="color: #82aaff">TodoList</span>() {
  <span style="color: #697098">// 1. 상태 정의</span>
  <span style="color: #c792ea">const</span> [todoState, setTodoState] = <span style="color: #82aaff">useState</span>({
    todos: [{ id: <span style="color: #f78c6c">1</span>, text: <span style="color: #c3e88d">'할일 1'</span>, done: <span style="color: #ff5874">false</span> }]
  });

  <span style="color: #697098">// 2. 훅 생성</span>
  <span style="color: #c792ea">const</span> handleTodoChange = <span style="color: #82aaff">useChange</span>(setTodoState);
  <span style="color: #c792ea">const</span> handleTodoUpdate = <span style="color: #82aaff">useUpdate</span>(setTodoState);

  <span style="color: #697098">// 3. 배열 조작 함수</span>
  <span style="color: #c792ea">const</span> <span style="color: #82aaff">addTodo</span> = () =&gt; {
    handleTodoUpdate([<span style="color: #c3e88d">'todos'</span>])((<span style="color: #f78c6c">prev</span>) =&gt; [
      ...prev,
      { id: Date.<span style="color: #82aaff">now</span>(), text: <span style="color: #c3e88d">'새 할일'</span>, done: <span style="color: #ff5874">false</span> }
    ]);
  };

  <span style="color: #c792ea">const</span> <span style="color: #82aaff">removeTodo</span> = (<span style="color: #f78c6c">index</span>) =&gt; {
    handleTodoUpdate([<span style="color: #c3e88d">'todos'</span>])((<span style="color: #f78c6c">prev</span>) =&gt; 
      prev.<span style="color: #82aaff">filter</span>((<span style="color: #f78c6c">_</span>, <span style="color: #f78c6c">i</span>) =&gt; i !== index)
    );
  };

  <span style="color: #697098">// 4. 사용</span>
  <span style="color: #c792ea">return</span> (
    &lt;<span style="color: #f07178">div</span>&gt;
      {todoState.todos.<span style="color: #82aaff">map</span>((<span style="color: #f78c6c">todo</span>, <span style="color: #f78c6c">index</span>) =&gt; (
        &lt;<span style="color: #f07178">div</span> <span style="color: #c792ea">key</span>={todo.id}&gt;
          &lt;<span style="color: #f07178">input</span> <span style="color: #c792ea">type</span>=<span style="color: #c3e88d">"checkbox"</span> <span style="color: #c792ea">checked</span>={todo.done} <span style="color: #c792ea">onChange</span>={handleTodoChange([<span style="color: #c3e88d">'todos'</span>, index, <span style="color: #c3e88d">'done'</span>])} /&gt;
          &lt;<span style="color: #f07178">input</span> <span style="color: #c792ea">value</span>={todo.text} <span style="color: #c792ea">onChange</span>={handleTodoChange([<span style="color: #c3e88d">'todos'</span>, index, <span style="color: #c3e88d">'text'</span>])} /&gt;
          &lt;<span style="color: #f07178">button</span> <span style="color: #c792ea">onClick</span>={() =&gt; <span style="color: #82aaff">removeTodo</span>(index)}&gt;삭제&lt;/<span style="color: #f07178">button</span>&gt;
        &lt;/<span style="color: #f07178">div</span>&gt;
      ))}
      &lt;<span style="color: #f07178">button</span> <span style="color: #c792ea">onClick</span>={addTodo}&gt;➕ 할일 추가&lt;/<span style="color: #f07178">button</span>&gt;
    &lt;/<span style="color: #f07178">div</span>&gt;
  );
}` }} />
      </details>

      {/* ============ 카운터 예제 ============ */}
      <h2>🔢 카운터 (useUpdate)</h2>
      <div className="card">
        <h3>값 업데이트</h3>
        <p>이전 값을 기반으로 새 값을 계산합니다</p>
        
        <div className="mt-4">
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
            <button onClick={() => handleCounterUpdate(['count'])((n) => n - counterState.step)} style={{ fontSize: '1.5rem', padding: '0.5rem 1.5rem' }}>−</button>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', minWidth: '100px', textAlign: 'center', color: '#a78bfa' }}>{counterState.count}</div>
            <button onClick={() => handleCounterUpdate(['count'])((n) => n + counterState.step)} style={{ fontSize: '1.5rem', padding: '0.5rem 1.5rem' }}>+</button>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8' }}>증가/감소 단위:</label>
            <input type="number" value={counterState.step} onChange={handleCounterChange(['step'])} min="1" style={{ width: '100px' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button onClick={() => handleCounterUpdate(['count'])(() => 0)}>초기화</button>
            <button onClick={() => handleCounterUpdate(['count'])((n) => n * 2)}>2배</button>
            <button onClick={() => handleCounterUpdate(['count'])((n) => Math.pow(n, 2))}>제곱</button>
          </div>
          <div className="value-display mt-2">
            <strong>현재 상태:</strong>
            <pre style={{ marginTop: '0.5rem', padding: '1rem', background: '#0f172a', borderRadius: '6px', overflow: 'auto' }}>
              {JSON.stringify(counterState, null, 2)}
            </pre>
          </div>
        </div>
      </div>

      <details style={{ marginTop: '1rem', marginBottom: '2rem', background: '#0a0e27', borderLeft: '4px solid #ffcb6b', borderRadius: '6px', overflow: 'hidden' }}>
        <summary style={{ padding: '1rem 1.5rem', fontWeight: 'bold', color: '#ffcb6b', cursor: 'pointer', background: '#0f1629' }}>
          🔢 전체 코드 보기 (클릭하여 펼치기)
        </summary>
        <pre style={{ padding: '1.5rem', background: '#0a0e27', overflow: 'auto', fontSize: '0.875rem', margin: 0, borderTop: '1px solid #1e293b', lineHeight: '1.6' }} dangerouslySetInnerHTML={{ __html: `<span style="color: #c792ea">import</span> { useState } <span style="color: #c792ea">from</span> <span style="color: #c3e88d">'react'</span>;
<span style="color: #c792ea">import</span> { useChange, useUpdate } <span style="color: #c792ea">from</span> <span style="color: #c3e88d">'sy-funcs'</span>;

<span style="color: #c792ea">function</span> <span style="color: #82aaff">Counter</span>() {
  <span style="color: #697098">// 1. 상태 정의</span>
  <span style="color: #c792ea">const</span> [counterState, setCounterState] = <span style="color: #82aaff">useState</span>({ count: <span style="color: #f78c6c">0</span>, step: <span style="color: #f78c6c">1</span> });
  
  <span style="color: #697098">// 2. 훅 생성</span>
  <span style="color: #c792ea">const</span> handleCounterChange = <span style="color: #82aaff">useChange</span>(setCounterState);
  <span style="color: #c792ea">const</span> handleCounterUpdate = <span style="color: #82aaff">useUpdate</span>(setCounterState);

  <span style="color: #697098">// 3. 사용 - 화살표 함수로 감싸기!</span>
  <span style="color: #c792ea">return</span> (
    &lt;<span style="color: #f07178">div</span>&gt;
      &lt;<span style="color: #f07178">button</span> <span style="color: #c792ea">onClick</span>={() =&gt; handleCounterUpdate([<span style="color: #c3e88d">'count'</span>])((<span style="color: #f78c6c">n</span>) =&gt; n - counterState.step)}&gt;−&lt;/<span style="color: #f07178">button</span>&gt;
      &lt;<span style="color: #f07178">div</span>&gt;{counterState.count}&lt;/<span style="color: #f07178">div</span>&gt;
      &lt;<span style="color: #f07178">button</span> <span style="color: #c792ea">onClick</span>={() =&gt; handleCounterUpdate([<span style="color: #c3e88d">'count'</span>])((<span style="color: #f78c6c">n</span>) =&gt; n + counterState.step)}&gt;+&lt;/<span style="color: #f07178">button</span>&gt;
      
      &lt;<span style="color: #f07178">input</span> <span style="color: #c792ea">type</span>=<span style="color: #c3e88d">"number"</span> <span style="color: #c792ea">value</span>={counterState.step} <span style="color: #c792ea">onChange</span>={handleCounterChange([<span style="color: #c3e88d">'step'</span>])} /&gt;
      
      &lt;<span style="color: #f07178">button</span> <span style="color: #c792ea">onClick</span>={() =&gt; handleCounterUpdate([<span style="color: #c3e88d">'count'</span>])(() =&gt; <span style="color: #f78c6c">0</span>)}&gt;초기화&lt;/<span style="color: #f07178">button</span>&gt;
      &lt;<span style="color: #f07178">button</span> <span style="color: #c792ea">onClick</span>={() =&gt; handleCounterUpdate([<span style="color: #c3e88d">'count'</span>])((<span style="color: #f78c6c">n</span>) =&gt; n * <span style="color: #f78c6c">2</span>)}&gt;2배&lt;/<span style="color: #f07178">button</span>&gt;
    &lt;/<span style="color: #f07178">div</span>&gt;
  );
}` }} />
      </details>

      {/* ============ Validation 예제 ============ */}
      <h2>✅ Validation + Auto Focus</h2>
      <div className="card">
        <h3>폼 Validation</h3>
        <p>실시간 validation과 자동 focus로 사용자 입력을 검증합니다</p>
        
        <div className="mt-4">
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8' }}>이메일:</label>
            <input ref={fieldRef?.(['user', 'email'])} type="email" placeholder="example@email.com" value={validationState.user.email} onChange={handleValidatedChange(['user', 'email'])} onBlur={handleBlur?.(['user', 'email'])} style={{ borderColor: getError?.(['user', 'email']) ? '#ef4444' : '#334155' }} />
            {getError?.(['user', 'email']) && <div style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem' }}>{getError?.(['user', 'email'])}</div>}
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8' }}>비밀번호:</label>
            <input ref={fieldRef?.(['user', 'password'])} type="password" placeholder="8자 이상" value={validationState.user.password} onChange={handleValidatedChange(['user', 'password'])} onBlur={handleBlur?.(['user', 'password'])} style={{ borderColor: getError?.(['user', 'password']) ? '#ef4444' : '#334155' }} />
            {getError?.(['user', 'password']) && <div style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem' }}>{getError?.(['user', 'password'])}</div>}
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8' }}>비밀번호 확인:</label>
            <input ref={fieldRef?.(['user', 'confirmPassword'])} type="password" placeholder="비밀번호 재입력" value={validationState.user.confirmPassword} onChange={handleValidatedChange(['user', 'confirmPassword'])} onBlur={handleBlur?.(['user', 'confirmPassword'])} style={{ borderColor: getError?.(['user', 'confirmPassword']) ? '#ef4444' : '#334155' }} />
            {getError?.(['user', 'confirmPassword']) && <div style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem' }}>{getError?.(['user', 'confirmPassword'])}</div>}
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8' }}>나이:</label>
            <input ref={fieldRef?.(['user', 'age'])} type="number" placeholder="18세 이상" value={validationState.user.age} onChange={handleValidatedChange(['user', 'age'])} onBlur={handleBlur?.(['user', 'age'])} style={{ borderColor: getError?.(['user', 'age']) ? '#ef4444' : '#334155' }} />
            {getError?.(['user', 'age']) && <div style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem' }}>{getError?.(['user', 'age'])}</div>}
          </div>

          <button onClick={() => { if (validateAll?.()) { alert('검증 통과!'); } else { alert('첫 번째 에러 필드로 자동 focus!'); }}} style={{ width: '100%', background: isValid ? '#10b981' : '#6b7280', marginTop: '1rem' }}>
            {isValid ? '✓ 검증 완료' : '검증하기'}
          </button>

          <div className="value-display mt-2">
            <strong>Validation 상태:</strong>
            <pre style={{ marginTop: '0.5rem', padding: '1rem', background: '#0f172a', borderRadius: '6px', overflow: 'auto' }}>
              {JSON.stringify({ isValid, errors: Object.keys(errors || {}).length > 0 ? errors : '없음' }, null, 2)}
            </pre>
          </div>
        </div>
      </div>

      <details style={{ marginTop: '1rem', marginBottom: '2rem', background: '#0a0e27', borderLeft: '4px solid #c3e88d', borderRadius: '6px', overflow: 'hidden' }}>
        <summary style={{ padding: '1rem 1.5rem', fontWeight: 'bold', color: '#c3e88d', cursor: 'pointer', background: '#0f1629' }}>
          ✅ 전체 코드 보기 (Validation + Auto Focus)
        </summary>
        <pre style={{ padding: '1.5rem', background: '#0a0e27', overflow: 'auto', fontSize: '0.875rem', margin: 0, borderTop: '1px solid #1e293b', lineHeight: '1.6' }} dangerouslySetInnerHTML={{ __html: `<span style="color: #c792ea">import</span> { useState } <span style="color: #c792ea">from</span> <span style="color: #c3e88d">'react'</span>;
<span style="color: #c792ea">import</span> { useValidatedChange, validators } <span style="color: #c792ea">from</span> <span style="color: #c3e88d">'sy-funcs'</span>;

<span style="color: #c792ea">function</span> <span style="color: #82aaff">ValidationForm</span>() {
  <span style="color: #697098">// 1. 상태 정의</span>
  <span style="color: #c792ea">const</span> [state, setState] = <span style="color: #82aaff">useState</span>({
    user: { email: <span style="color: #c3e88d">''</span>, password: <span style="color: #c3e88d">''</span>, confirmPassword: <span style="color: #c3e88d">''</span>, age: <span style="color: #c3e88d">''</span> }
  });

  <span style="color: #697098">// 2. useValidatedChange 훅 생성</span>
  <span style="color: #c792ea">const</span> { handleChange, handleBlur, getError, <span style="color: #89ddff">fieldRef</span>, validateAll, isValid } = 
    <span style="color: #82aaff">useValidatedChange</span>(state, setState, {
      validation: {
        rules: {
          <span style="color: #c3e88d">'user.email'</span>: [validators.<span style="color: #82aaff">required</span>(), validators.<span style="color: #82aaff">email</span>()],
          <span style="color: #c3e88d">'user.password'</span>: [validators.<span style="color: #82aaff">required</span>(), validators.<span style="color: #82aaff">minLength</span>(<span style="color: #f78c6c">8</span>)],
          <span style="color: #c3e88d">'user.confirmPassword'</span>: [validators.<span style="color: #82aaff">required</span>(), validators.<span style="color: #82aaff">match</span>([<span style="color: #c3e88d">'user'</span>, <span style="color: #c3e88d">'password'</span>])],
          <span style="color: #c3e88d">'user.age'</span>: [validators.<span style="color: #82aaff">required</span>(), validators.<span style="color: #82aaff">number</span>(), validators.<span style="color: #82aaff">min</span>(<span style="color: #f78c6c">18</span>)],
        }
      },
      validateOn: <span style="color: #c3e88d">'blur'</span>,
      <span style="color: #89ddff">autoFocus</span>: <span style="color: #ff5874">true</span>,  <span style="color: #697098">// ✨ 자동 focus</span>
    });

  <span style="color: #697098">// 3. 제출 핸들러</span>
  <span style="color: #c792ea">const</span> <span style="color: #82aaff">handleSubmit</span> = () =&gt; {
    <span style="color: #c792ea">if</span> (validateAll?.()) { <span style="color: #82aaff">alert</span>(<span style="color: #c3e88d">'검증 통과!'</span>); }
    <span style="color: #697098">// 에러 시 자동으로 첫 번째 에러 필드에 focus! 🎯</span>
  };

  <span style="color: #697098">// 4. 사용</span>
  <span style="color: #c792ea">return</span> (
    &lt;<span style="color: #f07178">form</span>&gt;
      &lt;<span style="color: #f07178">input</span>
        <span style="color: #89ddff">ref</span>={fieldRef?.([<span style="color: #c3e88d">'user'</span>, <span style="color: #c3e88d">'email'</span>])}  <span style="color: #697098">{/* ✨ ref 추가 */}</span>
        <span style="color: #c792ea">type</span>=<span style="color: #c3e88d">"email"</span>
        <span style="color: #c792ea">value</span>={state.user.email}
        <span style="color: #c792ea">onChange</span>={handleChange([<span style="color: #c3e88d">'user'</span>, <span style="color: #c3e88d">'email'</span>])}
        <span style="color: #c792ea">onBlur</span>={handleBlur?.([<span style="color: #c3e88d">'user'</span>, <span style="color: #c3e88d">'email'</span>])}
      /&gt;
      {getError?.([<span style="color: #c3e88d">'user'</span>, <span style="color: #c3e88d">'email'</span>]) && &lt;<span style="color: #f07178">span</span>&gt;{getError([<span style="color: #c3e88d">'user'</span>, <span style="color: #c3e88d">'email'</span>])}&lt;/<span style="color: #f07178">span</span>&gt;}
      
      <span style="color: #697098">/* 다른 필드들도 동일 */</span>
      
      &lt;<span style="color: #f07178">button</span> <span style="color: #c792ea">onClick</span>={handleSubmit}&gt;{isValid ? <span style="color: #c3e88d">'✓ 검증 완료'</span> : <span style="color: #c3e88d">'검증하기'</span>}&lt;/<span style="color: #f07178">button</span>&gt;
    &lt;/<span style="color: #f07178">form</span>&gt;
  );
}` }} />
      </details>

      {/* ============ 핵심 포인트 ============ */}
      <h2>💡 핵심 포인트</h2>
      <div className="card">
        <div style={{ marginBottom: '2rem' }}>
          <h4 style={{ color: '#a78bfa', marginBottom: '0.5rem' }}>1. 커링 문법의 장점</h4>
          <pre style={{ padding: '1.5rem', background: '#0a0e27', borderRadius: '6px', overflow: 'auto', fontSize: '0.875rem', lineHeight: '1.6' }} dangerouslySetInnerHTML={{ __html: `<span style="color: #697098">// ❌ 기존 방식 - 반복적이고 복잡</span>
<span style="color: #c792ea">const</span> <span style="color: #82aaff">handleNameChange</span> = (<span style="color: #f78c6c">e</span>) =&gt; {
  <span style="color: #82aaff">setState</span>(<span style="color: #f78c6c">prev</span> =&gt; ({ ...prev, user: { ...prev.user, name: e.target.value }}));
};

<span style="color: #697098">// ✅ sy-funcs - 간결하고 재사용 가능</span>
<span style="color: #c792ea">const</span> handleChange = <span style="color: #82aaff">useChange</span>(setState);
&lt;<span style="color: #f07178">input</span> <span style="color: #c792ea">onChange</span>={handleChange([<span style="color: #c3e88d">'user'</span>, <span style="color: #c3e88d">'name'</span>])} /&gt;` }} />
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h4 style={{ color: '#82aaff', marginBottom: '0.5rem' }}>2. useUpdate 주의사항</h4>
          <pre style={{ padding: '1.5rem', background: '#0a0e27', borderRadius: '6px', overflow: 'auto', fontSize: '0.875rem', lineHeight: '1.6' }} dangerouslySetInnerHTML={{ __html: `<span style="color: #697098">// ❌ 잘못된 사용 - 즉시 실행</span>
&lt;<span style="color: #f07178">button</span> <span style="color: #c792ea">onClick</span>={handleUpdate([<span style="color: #c3e88d">'count'</span>])((<span style="color: #f78c6c">n</span>) =&gt; n + <span style="color: #f78c6c">1</span>)}&gt;

<span style="color: #697098">// ✅ 올바른 사용 - 화살표 함수로 감싸기</span>
&lt;<span style="color: #f07178">button</span> <span style="color: #c792ea">onClick</span>={() =&gt; handleUpdate([<span style="color: #c3e88d">'count'</span>])((<span style="color: #f78c6c">n</span>) =&gt; n + <span style="color: #f78c6c">1</span>)}&gt;` }} />
        </div>

        <div>
          <h4 style={{ color: '#c3e88d', marginBottom: '0.5rem' }}>3. Auto Focus 사용법</h4>
          <pre style={{ padding: '1.5rem', background: '#0a0e27', borderRadius: '6px', overflow: 'auto', fontSize: '0.875rem', lineHeight: '1.6' }} dangerouslySetInnerHTML={{ __html: `<span style="color: #c792ea">const</span> { <span style="color: #89ddff">fieldRef</span>, validateAll } = <span style="color: #82aaff">useValidatedChange</span>(state, setState, {
  validation: { rules: {...} },
  <span style="color: #89ddff">autoFocus</span>: <span style="color: #ff5874">true</span>  <span style="color: #697098">// ✨ 이것만!</span>
});

&lt;<span style="color: #f07178">input</span> <span style="color: #89ddff">ref</span>={fieldRef?.([<span style="color: #c3e88d">'email'</span>])} /&gt;  <span style="color: #697098">// ✨ ref 추가</span>

<span style="color: #c792ea">if</span> (!validateAll?.()) {
  <span style="color: #697098">// 자동으로 첫 번째 에러 필드에 focus! 🎯</span>
}` }} />
        </div>
      </div>
    </div>
  );
}

export default App;
