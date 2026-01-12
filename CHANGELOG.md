# Changelog

이 프로젝트의 모든 주요 변경사항이 이 파일에 기록됩니다.

형식은 [Keep a Changelog](https://keepachangelog.com/ko/1.0.0/)를 따르며,
이 프로젝트는 [Semantic Versioning](https://semver.org/lang/ko/)을 준수합니다.

## [1.1.0] - 2026-01-12

### 추가됨
- **커링 기반 상태 업데이트 훅:**
  - `useChange` - 순수 JS로 깊은 경로 업데이트
  - `useChangeImmer` - Immer로 깊은 경로 업데이트
  - `useUpdate` - 순수 JS로 값 변환
  - `useUpdateImmer` - Immer로 값 변환
  
- **Utility 함수:**
  - `setIn` - 순수 JS로 불변 업데이트
  - `setInImmer` - Immer로 불변 업데이트
  - `getIn` - 깊은 경로에서 값 가져오기
  - `updateIn` - 순수 JS로 값 업데이트
  - `updateInImmer` - Immer로 값 업데이트
  - `defaultValueExtractor` - 이벤트 값 추출

- **Validation 기능:**
  - `useValidation` - 경로 기반 검증 훅
  - `useValidatedChange` - validation 통합 훅
  - `validators` - 14개 내장 validator
    - required, email, min, max
    - minLength, maxLength, pattern
    - match, oneOf, url, number, integer, custom
  - **Auto Focus** - validation 실패 시 자동 focus

- **문서:**
  - README.md - 메인 문서
  - VALIDATION.md - Validation 가이드
  - AUTO_FOCUS_GUIDE.md - Auto Focus 가이드
  - EXAMPLES.md - 사용 예제 모음
  - GUIDE.md - 개발 가이드
  - QUICKSTART.md - 빠른 시작
  - PROJECT_SUMMARY.md - 프로젝트 요약

### 변경됨
- 프로젝트 전체 재구성
- immutable.js 스타일의 커링 API로 전환
- 순수 JS와 Immer 선택 가능
- Playground 완전 재작성

### 제거됨
- 이전 버전의 useToggle, useLocalStorage, useDebounce 등
  (커링 기반 상태 관리에 집중)

---

## [1.0.0] - 2024-12-17

### 추가됨
- 초기 릴리즈
- 기본 hooks (useToggle, useLocalStorage, useDebounce)
- 기본 utils (cn, formatDate, sleep)

---

[1.1.0]: https://github.com/yourusername/my-hooks-lib/releases/tag/v1.1.0
[1.0.0]: https://github.com/yourusername/my-hooks-lib/releases/tag/v1.0.0
