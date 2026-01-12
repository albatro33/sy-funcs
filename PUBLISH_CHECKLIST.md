# npm 배포 체크리스트

## 📋 배포 전 확인사항

### ✅ 1. 코드 품질

- [x] TypeScript 타입 체크 통과
- [x] 빌드 성공
- [x] 무한 렌더링 해결
- [x] 성능 최적화 완료
- [x] 코드 압축(minify) 활성화

### ✅ 2. 문서

- [x] README.md - 메인 문서 작성
- [x] QUICKSTART.md - 빠른 시작 가이드
- [x] EXAMPLES.md - 사용 예제
- [x] VALIDATION.md - Validation 가이드
- [x] AUTO_FOCUS_GUIDE.md - Auto Focus 가이드
- [x] GUIDE.md - 개발 가이드
- [x] CHANGELOG.md - 변경 이력
- [x] LICENSE - MIT 라이선스

### ✅ 3. package.json 설정

- [x] name: `@albatro33/sy-funcs`
- [x] version: `1.1.0`
- [x] description 업데이트
- [x] keywords 업데이트
- [x] main, module, types 경로 설정
- [x] exports 필드 설정
- [x] peerDependencies 설정
- [x] files 필드 (dist만 포함)

### ✅ 4. 빌드 결과

```
✅ ESM: 6.54 KB (minified)
✅ CJS: 6.74 KB (minified)
✅ Types: 8.12 KB
✅ gzip 예상: ~2-3 KB
```

### ✅ 5. Playground

- [x] 4가지 데모 작동 확인
- [x] Midnight 테마 적용
- [x] Collapsible 코드 블록
- [x] Syntax highlighting

### ⚠️ 6. 배포 전 수정 필요

#### package.json

```json
{
  "author": "Your Name <your.email@example.com>",  // ⚠️ 실제 정보로 변경
  "repository": {
    "url": "https://github.com/yourusername/my-hooks-lib"  // ⚠️ 실제 repo로 변경
  },
  "homepage": "https://github.com/yourusername/my-hooks-lib#readme"  // ⚠️ 변경
}
```

---

## 🚀 배포 명령어

### 1. 최종 확인

```bash
# 타입 체크
npm run typecheck

# 빌드
npm run build

# playground 테스트
npm run playground
```

### 2. npm 로그인

```bash
npm login
```

### 3. 배포

```bash
npm publish
```

### 4. 배포 확인

```bash
# npm 페이지 확인
https://www.npmjs.com/package/@albatro33/sy-funcs

# 설치 테스트
npm install @albatro33/sy-funcs
```

---

## 📦 배포 후 할 일

### 1. GitHub Release 생성

```bash
git tag v1.1.0
git push origin v1.1.0
```

GitHub에서 Release 작성:
- Tag: v1.1.0
- Title: @albatro33/sy-funcs v1.1.0 - 커링 기반 상태 업데이트 + Validation
- Description: CHANGELOG.md 내용 복사

### 2. README 뱃지 추가 (선택)

```markdown
![npm version](https://img.shields.io/npm/v/@albatro33/sy-funcs)
![bundle size](https://img.shields.io/bundlephobia/minzip/@albatro33/sy-funcs)
![license](https://img.shields.io/npm/l/@albatro33/sy-funcs)
```

### 3. 홍보 (선택)

- Twitter/X
- Reddit (r/reactjs)
- Dev.to 블로그 포스트

---

## 🎯 배포 완료 후

```bash
# 다른 프로젝트에서 사용
cd c:\Codes\blog
npm install @albatro33/sy-funcs

# 또는 로컬 테스트
npm install ../my-hooks-lib
```

---

## 🔄 버전 업데이트 시

```bash
# patch (1.1.0 → 1.1.1)
npm version patch

# minor (1.1.0 → 1.2.0)
npm version minor

# major (1.1.0 → 2.0.0)
npm version major

# 배포
npm publish
```

---

**준비 완료!** 🎊
