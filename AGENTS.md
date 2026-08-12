# AGENTS.md

이 문서는 이 저장소에서 작업하는 개발자와 코딩 에이전트가 따라야 하는 규칙이다. 저장소 루트와 모든 하위 경로에 적용한다.

## 1. 프로젝트 목표

- UI의 원본 구현은 React + TypeScript로 작성한다.
- 동일한 UI를 React 애플리케이션과 Vanilla HTML 양쪽에 제공한다.
- Vanilla HTML API는 `ds-*` Custom Element와 Shadow DOM을 사용한다.
- HTML 소비자는 React 또는 ReactDOM을 별도로 설치하지 않아도 된다.
- React 소비자는 자신의 React 런타임을 사용하며 라이브러리가 React를 중복 번들하지 않는다.
- npm 패키지는 전체 사용과 컴포넌트별 선택 사용을 모두 지원한다.

## 2. 폴더 역할

```text
src/
├─ react/                 React 원본 컴포넌트, 타입, Storybook 스토리
├─ elements/              React 컴포넌트를 감싸는 ds-* Custom Element
├─ entries/react/         React 컴포넌트별 공개 진입점
├─ styles/
│  ├─ tokens.css          공개 디자인 토큰
│  ├─ react.css           React 소비자용 통합 CSS
│  └─ components/         컴포넌트별 공유 스타일
├─ demo/                  React 개발 예제
└─ standalone.ts          모든 Custom Element를 등록하는 진입점

examples/vanilla/         빌드된 패키지를 사용하는 순수 HTML 예제
tests/                    Vitest 단위 및 통합 테스트
bin/                      npm 패키지에 포함되는 CLI
scripts/                  저장소 빌드 보조 스크립트
.storybook/               Storybook 전역 설정
```

- 새 역할의 코드가 필요하지 않으면 최상위 폴더를 추가하지 않는다.
- 생성물인 `dist/`, `storybook-static/`, `examples/vanilla/vendor/`는 커밋하지 않는다.
- 테스트를 통과시키기 위해 생성물을 직접 수정하지 않는다. 항상 원본 소스나 빌드 설정을 수정한다.

## 3. 컴포넌트 구조

새 컴포넌트 `Example`은 필요에 따라 다음 파일을 추가한다.

```text
src/react/Example.tsx
src/react/Example.stories.tsx
src/elements/ds-example.tsx
src/entries/react/example.ts
src/styles/components/example.css
```

그리고 다음 위치를 갱신한다.

- `src/react/index.ts`: React 통합 export
- `src/elements/index.ts`: Custom Element 통합 등록 및 export
- `src/styles/react.css`: React용 컴포넌트 CSS import
- `vite.react.config.ts`: React 컴포넌트별 엔트리
- `vite.elements.config.ts`: Custom Element별 엔트리
- `package.json`: 공개 `exports`
- `bin/copy-assets.mjs`: `ds-copy`와 `ds-build`가 공유하는 컴포넌트 목록과 자산 복사 로직
- `README.md`와 `examples/vanilla/index.html`: 공개 사용법이 달라질 때 갱신

## 4. React 코드 규칙

- 컴포넌트 파일은 PascalCase를 사용한다: `Button.tsx`, `Input.tsx`.
- 컴포넌트별 공개 엔트리는 소문자를 사용하되 `src/entries/react/`에 둔다: `button.ts`.
- Windows에서는 `Button.tsx`와 `button.ts`를 같은 폴더에 만들지 않는다. 대소문자만 다른 파일은 금지한다.
- Props 타입은 컴포넌트와 함께 export하고 `<Component>Props`로 명명한다.
- DOM 기반 컴포넌트는 가능한 경우 네이티브 HTML 속성을 확장하고 ref를 전달한다.
- React 원본 컴포넌트에서 `customElements`, `attachShadow`, `connectedCallback`을 사용하지 않는다.
- React 원본 컴포넌트는 브라우저 전역에 불필요하게 의존하지 않는다. `document`가 필요한 portal 등은 SSR에서 안전하게 처리한다.
- Web Component 전용 속성 변환과 `CustomEvent` 생성은 `src/elements/`에서 담당한다.
- 공개 prop의 기본값과 허용 값은 타입, Storybook Controls, Web Component 어댑터에서 일치해야 한다.

## 5. Web Component 규칙

- 태그 이름은 반드시 `ds-` 접두사와 kebab-case를 사용한다.
- 모든 React 기반 Custom Element는 `ReactCustomElement`를 확장한다.
- 컴포넌트는 Shadow DOM 안에 렌더링하며 기본 모드는 `open`으로 유지한다.
- HTML 속성은 kebab-case를 사용하고 `observedAttributes`에 명시한다.
- 문자열, 숫자, 불리언처럼 직렬화 가능한 값은 속성으로 제공한다.
- 객체, 배열, 콜백 같은 복합 값은 필요할 때 DOM 프로퍼티로 제공한다.
- 속성 변경은 React props에 즉시 반영되어야 한다.
- 연결 해제 시 React Root를 unmount해 이벤트와 메모리를 정리한다.
- 표준 DOM 이벤트로 충분하면 별도의 CustomEvent를 만들지 않는다. 예: 버튼은 표준 `click`을 사용한다.
- 추가 데이터가 필요한 이벤트는 `ds-change`, `ds-close`처럼 `ds-` 접두사를 사용하고 `bubbles: true`, `composed: true`로 전달한다.
- Custom Element 등록은 중복 실행에 안전해야 하며 `registerElement()`를 사용한다.
- 폼 컨트롤은 가능한 경우 `ElementInternals`와 form-associated custom element 기능을 사용한다.

## 6. 스타일 규칙

- 컴포넌트 스타일은 `src/styles/components/<name>.css`에 둔다.
- 같은 스타일 원본을 React 빌드와 Shadow DOM 빌드가 공유해야 한다.
- 공개 테마 값은 `src/styles/tokens.css`의 `--ds-*` CSS 변수로 정의한다.
- 클래스 이름은 `ds-` 접두사를 사용한다. BEM 형태의 하위 요소는 `ds-component__part`를 사용한다.
- Shadow DOM 내부 스타일에는 반드시 CSS 변수 fallback을 둔다.
- 소비자가 내부 구현 클래스에 의존하도록 문서화하지 않는다.
- 외부 커스터마이징이 필요하면 CSS 변수 또는 안정적으로 유지할 `part`를 명시적으로 공개한다.
- 컴포넌트 내부에 임의의 전역 reset이나 `body`, `html` 스타일을 추가하지 않는다.
- 토큰 이름 변경은 공개 API 변경으로 취급한다.

## 7. 접근성 규칙

- 기본적으로 네이티브 HTML 요소와 동작을 우선한다.
- 인터랙티브 요소는 키보드로 조작 가능해야 한다.
- focus 표시를 제거하지 않는다. 변경할 경우 동등하거나 더 명확한 표시를 제공한다.
- 입력 컴포넌트는 label, error, disabled, required 상태를 보조 기술에 전달한다.
- Modal은 dialog 역할, 이름, Escape 닫기, 초기 focus와 focus 복귀를 지원한다.
- 아이콘 전용 버튼에는 접근 가능한 이름을 제공한다.
- Storybook 접근성 패널에서 발견된 오류를 정당한 이유 없이 무시하지 않는다.

## 8. Storybook 규칙

- 모든 공개 React 컴포넌트에는 같은 폴더의 `*.stories.tsx` 파일이 있어야 한다.
- 스토리는 CSF 형식과 `Meta`, `StoryObj` 타입을 사용한다.
- `tags: ["autodocs"]`를 사용해 공개 Props 문서를 생성한다.
- 기본 상태 외에 disabled, error, variant, 긴 콘텐츠 등 중요한 상태를 별도 스토리로 제공한다.
- Props로 조절 가능한 값은 가능한 경우 Controls에서 편집 가능하게 한다.
- 상태를 가진 예제는 실제 사용자가 열고 닫거나 입력할 수 있어야 한다.
- 스토리는 배포 타입과 번들에 포함하지 않는다.

## 9. 테스트 규칙

- React 동작은 Testing Library의 역할 및 접근 가능한 이름 기반 쿼리를 우선한다.
- Custom Element는 Shadow Root 렌더링, 속성 반영, 이벤트, 연결 해제를 검증한다.
- 비동기 React 렌더링은 임의의 지연보다 `waitFor`를 사용한다.
- 버그 수정에는 가능하면 실패를 재현하는 회귀 테스트를 먼저 추가한다.
- 새 공개 컴포넌트에는 최소한 기본 렌더링과 핵심 상호작용 테스트를 추가한다.
- 폼 컴포넌트는 값 동기화와 폼 제출을, overlay 컴포넌트는 키보드와 focus 동작을 검증한다.

## 10. 빌드와 배포 규칙

- React 빌드에서는 `react`, `react-dom`, `react/jsx-runtime`을 external로 유지한다.
- HTML용 Elements 및 standalone 빌드에는 React 런타임을 포함한다.
- `standalone.js`는 모든 Custom Element를 등록하는 편의 번들이다.
- 컴포넌트별 Elements 엔트리는 필요한 공유 청크만 import해야 한다.
- `ds-copy`는 요청한 컴포넌트와 실제 import 의존 파일만 복사해야 한다.
- `ds-build`는 소비자 소스에서 발견한 `ds-*` 컴포넌트와 명시적 include 항목만 빌드하고, 관리 대상이 아닌 파일을 삭제하지 않아야 한다.
- 새 공개 진입점을 추가하면 JavaScript, 타입 선언, `package.json#exports`가 모두 일치하는지 확인한다.
- npm 패키지에는 `bin/`, `dist/`, `README.md`만 포함한다.
- 패키지 이름은 `@xo-yeon/admin-design-system`을 사용한다.
- 버전이 지정된 공개 API를 호환성 없이 변경하지 않는다. 변경 시 SemVer에 맞춰 버전을 올린다.
- npm 게시 전 `npm pack --dry-run`으로 포함 파일을 확인한다.

## 11. 필수 검증 명령

변경 범위에 맞게 검사하되, 공개 컴포넌트나 빌드 설정을 수정한 경우 아래 명령을 모두 실행한다.

```bash
npm run typecheck
npm test
npm run build
npm run build-storybook
npm pack --dry-run
```

HTML 배포 경로나 `ds-copy`를 수정한 경우 추가로 별도 임시 프로젝트에서 패키지를 설치하고 확인한다.

```bash
npm pack
npm install /path/to/xo-yeon-admin-design-system-<version>.tgz
npx ds-copy button --out-dir ./public/vendor/design-system
```

- 순수 HTML 페이지에서 React를 별도로 로드하지 않고 컴포넌트가 렌더링되는지 확인한다.
- 브라우저 console에 error 또는 warning이 없는지 확인한다.
- 외부의 일반 `button`, `input` CSS가 Shadow DOM 내부 스타일을 덮어쓰지 않는지 확인한다.

## 12. Git 규칙

- `dist/`, Storybook 정적 출력, 임시 소비 프로젝트와 `.tgz` 파일을 커밋하지 않는다.
- 관련 없는 사용자 변경을 수정하거나 되돌리지 않는다.
- 커밋 전 `git diff --check`와 필요한 검증 명령을 실행한다.
- 커밋 메시지는 Conventional Commits 형태를 권장한다.

```text
feat: add select component
fix: preserve input value after reconnect
docs: document theming tokens
test: cover modal escape behavior
```

## 13. 완료 기준

컴포넌트 작업은 다음 조건을 모두 만족해야 완료로 본다.

- React와 HTML 공개 API가 정의되어 있다.
- React 직접 사용과 `ds-*` 사용이 같은 핵심 동작을 제공한다.
- Shadow DOM 스타일과 공개 토큰이 적용된다.
- Storybook 스토리와 자동 문서가 있다.
- 접근성과 핵심 상호작용 테스트가 있다.
- 컴포넌트별 import와 `ds-copy` 선택 복사가 동작한다.
- 타입 검사, 테스트, 패키지 빌드와 Storybook 빌드가 통과한다.
- 공개 사용법 또는 API가 바뀌었다면 README도 갱신되어 있다.
