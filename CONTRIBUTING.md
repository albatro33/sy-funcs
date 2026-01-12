# 기여 가이드

my-hooks-lib에 기여해주셔서 감사합니다! 🎉

## 개발 환경 설정

1. 저장소를 포크하고 클론합니다:
```bash
git clone https://github.com/yourusername/my-hooks-lib.git
cd my-hooks-lib
```

2. 의존성을 설치합니다:
```bash
npm install
```

3. 개발 모드를 실행합니다:
```bash
npm run dev
```

4. 새 터미널에서 playground를 실행합니다:
```bash
npm run playground
```

## 프로젝트 구조

```
my-hooks-lib/
├── src/
│   ├── hooks/          # React 훅
│   │   ├── index.ts    # 훅 export
│   │   └── use*.ts     # 각 훅 구현
│   ├── utils/          # 유틸리티 함수
│   │   ├── index.ts    # 유틸 export
│   │   └── *.ts        # 각 유틸 구현
│   └── index.ts        # 메인 진입점
├── playground/         # 로컬 테스트 환경
└── dist/              # 빌드 결과물 (자동 생성)
```

## 기여 프로세스

1. **이슈 확인**: 기여하기 전에 관련 이슈가 있는지 확인하거나 새로 생성합니다.

2. **브랜치 생성**: 기능별로 새 브랜치를 만듭니다.
```bash
git checkout -b feature/awesome-hook
```

3. **코드 작성**:
   - 새 훅은 `src/hooks/` 폴더에
   - 새 유틸은 `src/utils/` 폴더에
   - 반드시 TypeScript로 작성
   - JSDoc 주석 필수

4. **테스트**: playground에서 작동 확인
```bash
npm run build
npm run playground
```

5. **커밋**: 명확한 커밋 메시지 작성
```bash
git commit -m "feat: Add useAwesomeHook"
```

6. **푸시 및 PR**:
```bash
git push origin feature/awesome-hook
```

## 코드 스타일 가이드

### TypeScript

- **타입 안정성**: 모든 함수에 명시적 타입 정의
- **제네릭 사용**: 재사용 가능한 코드에는 제네릭 활용
- **strict 모드**: tsconfig의 strict 옵션 준수

### JSDoc 주석

모든 공개 함수/훅에는 상세한 JSDoc 주석이 필요합니다:

```typescript
/**
 * 함수의 간단한 설명
 * 
 * 더 자세한 설명과 사용 사례
 * 
 * @example
 * ```tsx
 * const result = myFunction('example')
 * ```
 * 
 * @param paramName - 파라미터 설명
 * @returns 반환값 설명
 */
export function myFunction(paramName: string): string {
  // 구현
}
```

### 훅 작성 규칙

1. **이름**: `use`로 시작
2. **단일 책임**: 하나의 명확한 목적
3. **안전성**: SSR 환경 고려
4. **최적화**: 불필요한 리렌더링 방지 (useCallback, useMemo)
5. **클린업**: 필요시 useEffect cleanup

### 유틸 함수 규칙

1. **순수 함수**: 사이드 이펙트 없이
2. **타입 안정성**: 엄격한 타입 정의
3. **에러 처리**: 적절한 에러 처리
4. **성능**: 효율적인 알고리즘

## 커밋 메시지 컨벤션

[Conventional Commits](https://www.conventionalcommits.org/) 규칙을 따릅니다:

- `feat:` - 새로운 기능
- `fix:` - 버그 수정
- `docs:` - 문서 변경
- `style:` - 코드 포맷팅 (기능 변경 없음)
- `refactor:` - 코드 리팩토링
- `test:` - 테스트 추가/수정
- `chore:` - 빌드/설정 변경

예시:
```
feat: Add useMediaQuery hook
fix: Fix useLocalStorage SSR issue
docs: Update README with new examples
```

## 새 훅 추가하기

1. `src/hooks/useYourHook.ts` 파일 생성
2. 훅 구현 (TypeScript + JSDoc)
3. `src/hooks/index.ts`에 export 추가
4. `playground/src/App.tsx`에 테스트 코드 추가
5. `README.md`에 문서 추가
6. `CHANGELOG.md` 업데이트

## 새 유틸 추가하기

1. `src/utils/yourUtil.ts` 파일 생성
2. 함수 구현 (TypeScript + JSDoc)
3. `src/utils/index.ts`에 export 추가
4. `playground/src/App.tsx`에 테스트 코드 추가
5. `README.md`에 문서 추가
6. `CHANGELOG.md` 업데이트

## 질문이나 도움이 필요하신가요?

- 이슈를 생성하여 질문해주세요
- 논의가 필요한 경우 Discussion을 활용해주세요

다시 한번 기여해주셔서 감사합니다! 🙏

