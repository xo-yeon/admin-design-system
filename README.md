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

## 일반 HTML에서 사용한 UI만 자동 빌드

소비자는 컴포넌트 목록을 관리하지 않고 패키지 전체를 일반 dependency로 설치합니다. npm에 게시하기 전에는 GitHub 저장소에서 설치할 수 있습니다.

```bash
npm install github:xo-yeon/admin-design-system
```

npm 레지스트리에 게시한 이후에는 다음 명령을 사용합니다.

```bash
npm install @xo-yeon/admin-design-system
```

소비자 프로젝트의 HTML 빌드 명령에 `ds-build`를 한 번 연결합니다. 아래 예시는 `src` 폴더를 검사하고 필요한 디자인 시스템 파일을 `public` 폴더에 생성합니다.

```json
{
  "scripts": {
    "build:design-system": "ds-build --src ./src --out-dir ./public/vendor/design-system",
    "build": "npm run build:design-system"
  }
}
```

기존 `build` 명령이 있다면 디자인 시스템 빌드를 앞에 연결합니다.

```json
{
  "scripts": {
    "build": "npm run build:design-system && 기존-build-명령"
  }
}
```

`npm run build`를 실행하면 `ds-build`가 HTML, JavaScript 및 서버 템플릿 소스에서 `ds-*` 사용을 자동으로 찾습니다.

```html
<ds-button variant="primary">저장</ds-button>
<ds-input label="이름"></ds-input>
```

위 소스에서는 Button, Input, 디자인 토큰과 두 컴포넌트의 실행에 필요한 공통 파일만 생성됩니다. 사용하지 않은 Modal과 전체 번들인 `standalone.js`는 빌드 결과에 포함되지 않습니다.

HTML은 빌드가 자동 생성하는 고정된 `loader.js`만 불러옵니다. 사용하는 컴포넌트가 바뀌어도 이 코드를 수정할 필요가 없습니다.

```html
<link rel="stylesheet" href="/vendor/design-system/tokens.css" />
<script type="module" src="/vendor/design-system/loader.js"></script>
```

소스 폴더가 여러 개라면 `--src`를 반복해서 지정할 수 있습니다.

```bash
ds-build --src ./templates --src ./scripts --out-dir ./public/vendor/design-system
```

태그명을 동적으로 조합해 정적 분석으로 찾을 수 없는 UI만 `--include`에 예외로 추가합니다.

```bash
ds-build --src ./src --out-dir ./public/vendor/design-system --include modal
```

빌드 결과에는 `.ds-build-manifest.json`이 생성됩니다. 다음 빌드에서는 이 목록을 기준으로 더 이상 사용하지 않는 디자인 시스템 파일만 정리하며, 관리 대상이 아닌 소비자 파일은 삭제하지 않습니다. 안전을 위해 첫 실행의 출력 폴더는 비어 있어야 합니다.

컴포넌트를 직접 선택해 복사해야 하는 특수 환경에서는 기존 `ds-copy`도 계속 사용할 수 있습니다.

```bash
npx ds-copy button input --out-dir ./public/vendor/design-system
```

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
