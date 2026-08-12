# Admin Design System

React로 작성하고 React 애플리케이션과 일반 HTML 양쪽에 제공하는 디자인 시스템 시작점입니다. Web Component 버전은 Shadow DOM으로 스타일을 격리합니다.

## 개발

```bash
npm install
npm run dev
```

React 개발 화면은 기본 Vite 주소에서 확인합니다. 일반 HTML 소비 환경은 다음 명령으로 확인합니다.

```bash
npm run dev:html
```

## Storybook

컴포넌트 상태, Controls, 자동 문서와 접근성 검사 패널을 확인합니다.

```bash
npm run storybook
```

정적 Storybook 사이트를 생성하려면 다음 명령을 사용합니다.

```bash
npm run build-storybook
```

## 빌드

```bash
npm run typecheck
npm test
npm run build
```

## 일반 HTML에서 전체 사용

npm 레지스트리에 게시한 이후에는 다음처럼 설치합니다.

```bash
npm install @xo-yeon/admin-design-system
npx ds-copy all --out-dir ./public/vendor/design-system
```

npm에 게시하기 전에는 GitHub 저장소에서 직접 설치할 수도 있습니다.

```bash
npm install github:xo-yeon/admin-design-system
npx ds-copy all --out-dir ./public/vendor/design-system
```

```html
<link rel="stylesheet" href="/vendor/design-system/tokens.css" />
<script type="module" src="/vendor/design-system/standalone.js"></script>

<ds-button variant="primary">저장</ds-button>
```

## 일반 HTML에서 선택적 사용

```bash
npx ds-copy button input --out-dir ./public/vendor/design-system
```

```html
<link rel="stylesheet" href="/vendor/design-system/tokens.css" />
<script type="module">
  import "/vendor/design-system/elements/button.js";
  import "/vendor/design-system/elements/input.js";
</script>
```

선택한 엔트리와 실행에 필요한 의존 파일만 정적 폴더에 복사되며 브라우저도 해당 파일만 요청합니다.

## React에서 사용

```tsx
import { Button } from "@xo-yeon/admin-design-system/react/button";
import "@xo-yeon/admin-design-system/react.css";

export function SaveButton() {
  return <Button variant="primary">저장</Button>;
}
```

React용 빌드는 소비자 프로젝트의 React를 사용하고, HTML용 빌드만 자체 React 런타임을 포함합니다.

## 버튼 변형

React와 일반 HTML에서 같은 `variant` 이름을 사용합니다.

```tsx
<Button variant="primary">저장</Button>
<Button variant="outlined">자세히 보기</Button>
<Button variant="subtle">필터</Button>
<Button variant="white">계정 보기</Button>
<Button variant="secondary">취소</Button>
<Button variant="danger">삭제</Button>
```

```html
<ds-button variant="primary">저장</ds-button>
<ds-button variant="outlined">자세히 보기</ds-button>
<ds-button variant="subtle">필터</ds-button>
```

기본 테마는 Purple `#7132f5`, near-black `#101114`, 12px control radius를 사용합니다. 색상과 글꼴은 `tokens.css`의 `--ds-*` CSS 변수로 재정의할 수 있으며 자세한 시각 기준은 `DESIGN.md`를 참고합니다.
