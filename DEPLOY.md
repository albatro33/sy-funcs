# 배포 가이드

## 🚀 npm 배포 방법

### 준비사항

1. npm 계정이 있어야 함 (https://www.npmjs.com/signup)
2. git이 설치되어 있어야 함
3. GitHub 저장소 생성 완료

---

## 단계별 배포

### 1️⃣ 로컬 테스트

```bash
cd c:\Codes\my-hooks-lib

# 빌드
npm run build

# 타입 체크
npm run typecheck

# playground 확인
npm run playground
```

### 2️⃣ Git 커밋 & 푸시

```bash
git status
git add .
git commit -m "chore: release v1.1.0"
git push origin main
```

### 3️⃣ npm 로그인

```bash
npm login
```

- Username: (npm 사용자명)
- Password: (npm 비밀번호)
- Email: (이메일)
- OTP: (2FA 사용 시)

### 4️⃣ 배포!

```bash
npm publish
```

> **주의**: 패키지 이름이 이미 사용 중이면 에러가 발생합니다.  
> 그럴 경우 `package.json`의 `name`을 변경하세요.

### 5️⃣ 배포 확인

```bash
# npm에서 확인
https://www.npmjs.com/package/@albatro33/sy-funcs

# 설치 테스트
npm install @albatro33/sy-funcs
```

### 6️⃣ GitHub Release

```bash
git tag v1.1.0
git push origin v1.1.0
```

https://github.com/albatro33/sy-funcs/releases/new 에서:
- Tag: `v1.1.0`
- Title: `@albatro33/sy-funcs v1.1.0 - 커링 기반 상태 업데이트 + Validation`
- Description: CHANGELOG.md 내용 복사

---

## 🔄 버전 업데이트

### Patch (버그 수정)

```bash
npm version patch  # 1.1.0 → 1.1.1
npm publish
git push && git push --tags
```

### Minor (새 기능)

```bash
npm version minor  # 1.1.0 → 1.2.0
npm publish
git push && git push --tags
```

### Major (Breaking Changes)

```bash
npm version major  # 1.1.0 → 2.0.0
npm publish
git push && git push --tags
```

---

## 🎯 배포 후

### 다른 프로젝트에서 사용

```bash
cd c:\Codes\blog
npm install sy-funcs
```

```tsx
import { useChange, validators } from '@albatro33/sy-funcs';

function MyComponent() {
  const [state, setState] = useState({});
  const handleChange = useChange(setState);
  
  return <input onChange={handleChange(['field'])} />;
}
```

---

## ⚠️ 배포 실패 시

### "Package name already exists"

→ `package.json`의 `name`을 변경

### "You must be logged in"

→ `npm login` 다시 실행

### "No permission to publish"

→ 패키지 이름 확인 (다른 사람 소유일 수 있음)

---

**준비 완료!** 🎊
