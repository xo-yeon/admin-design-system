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

### 기본 HTML + Vanilla JavaScript + Live Server

아래 예제는 `index.html`이 프로젝트 루트에 있고, VS Code Live Server가 프로젝트 루트를 그대로 서비스하는 환경을 기준으로 합니다.

#### 1. 프로젝트 준비 및 패키지 설치

`package.json`이 없는 프로젝트라면 먼저 생성한 뒤 디자인 시스템을 설치합니다.

```bash
npm init -y
npm install github:xo-yeon/admin-design-system
```

이미 `package.json`이 있다면 `npm init -y`는 실행하지 않아도 됩니다. 이전 GitHub 커밋이 `package-lock.json`에 고정되어 있을 때는 최신 `main`을 다시 지정합니다.

```bash
npm install github:xo-yeon/admin-design-system#main
```

#### 2. 디자인 시스템 빌드 명령 추가

프로젝트 루트의 `index.html`을 검사하도록 소비자 프로젝트의 `package.json`에 다음 script를 추가합니다. 기존 `scripts` 항목이 있다면 해당 항목을 유지한 채 `build:design-system`만 합칩니다.

```json
{
  "scripts": {
    "build:design-system": "ds-build --src ./index.html --out-dir ./public/vendor/design-system"
  }
}
```

HTML과 JavaScript가 `src` 폴더에 모여 있다면 파일 하나 대신 폴더 전체를 지정할 수 있습니다.

```json
{
  "scripts": {
    "build:design-system": "ds-build --src ./src --out-dir ./public/vendor/design-system"
  }
}
```

#### 3. HTML 작성

Live Server가 프로젝트 루트를 서비스하면 브라우저 URL에도 `public` 경로가 포함됩니다. 따라서 프로젝트 루트의 `index.html`에서는 다음처럼 `./public/...` 경로를 사용합니다.

```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Admin Design System</title>

    <!-- 공개 색상, 폰트, 간격 등의 CSS 변수 -->
    <link
      rel="stylesheet"
      href="./public/vendor/design-system/tokens.css"
    />

    <!-- ds-build가 현재 HTML에서 사용한 UI만 등록하도록 생성 -->
    <script
      type="module"
      src="./public/vendor/design-system/loader.js"
    ></script>

    <!-- loader.js 다음에 한 번 호출하면 모든 ds-* 요소에 적용됩니다. -->
    <script type="module">
      window.AdminDesignSystem.setTheme({ primary: "#2563eb" });
    </script>
  </head>
  <body>
    <ds-input
      id="user-input"
      label="사용자 이름"
      placeholder="이름을 입력하세요"
    ></ds-input>

    <ds-button id="submit-button" variant="primary">
      저장하기
    </ds-button>

    <script type="module">
      const input = document.getElementById("user-input");
      const button = document.getElementById("submit-button");

      input.addEventListener("ds-change", (event) => {
        console.log("입력값:", event.detail.value);
      });

      button.addEventListener("click", () => {
        alert(`입력된 값: ${input.value}`);
      });
    </script>
  </body>
</html>
```

`tokens.css`는 디자인 변수만 제공합니다. 실제 컴포넌트 등록과 Shadow DOM 내부 스타일 적용에는 `loader.js`가 반드시 필요합니다.

`setTheme()`은 지정한 primary를 버튼, 링크, 선택 상태, Spinner와 focus ring에 공통 적용합니다. hover와 옅은 배경색은 primary에서 자동으로 만들어지므로 요소마다 색상을 설정할 필요가 없습니다.

#### 4. 사용한 UI 자동 빌드

Live Server를 열기 전에 다음 명령을 실행합니다.

```bash
npm run build:design-system
```

위 HTML에서는 `ds-input`과 `ds-button`을 자동으로 발견하므로 다음과 같은 파일이 생성됩니다.

```text
public/vendor/design-system/
├─ .ds-build-manifest.json
├─ tokens.css
├─ loader.js
└─ elements/
   ├─ button.js
   ├─ input.js
   └─ shared/
      └─ 실행에 필요한 공통 파일
```

자동 생성된 `loader.js`는 다음과 같은 역할을 합니다. 이 파일은 직접 수정하지 않습니다.

```js
import "./elements/button.js";
import "./elements/input.js";
```

#### 5. Live Server 실행

VS Code에서 프로젝트 루트의 `index.html`을 선택하고 **Open with Live Server**를 실행합니다. 기본 설정이라면 다음과 비슷한 주소가 열립니다.

```text
http://127.0.0.1:5500/index.html
```

이때 디자인 시스템 파일의 실제 요청 주소에는 `public`이 포함됩니다.

```text
http://127.0.0.1:5500/public/vendor/design-system/tokens.css
http://127.0.0.1:5500/public/vendor/design-system/loader.js
```

`index.html`을 `file://` 주소로 직접 열면 ES Module 로딩이 제한될 수 있으므로 반드시 Live Server와 같은 HTTP 서버로 실행합니다.

#### 6. 사용하는 UI가 바뀌었을 때

HTML에 새로운 컴포넌트를 추가하거나 기존 컴포넌트를 제거한 뒤 빌드 명령을 다시 실행합니다.

```bash
npm run build:design-system
```

예를 들어 `<ds-modal>`을 추가하면 Modal 파일이 자동으로 포함되고, `<ds-input>`을 모두 제거하면 다음 빌드에서 Input 전용 파일도 제거됩니다. HTML의 `tokens.css`와 `loader.js` 경로는 변경하지 않습니다. 브라우저에 이전 결과가 남아 있으면 강력 새로고침을 실행합니다.

#### Live Server와 `public` 웹 루트의 경로 차이

서버가 어떤 폴더를 웹 루트로 사용하는지에 따라 HTML 경로가 달라집니다.

| 실행 환경 | 서버 루트 | HTML에서 사용하는 경로 |
|---|---|---|
| Live Server가 프로젝트 루트를 서비스 | 프로젝트 루트 | `./public/vendor/design-system/loader.js` |
| 중첩된 HTML에서 프로젝트 루트 기준으로 접근 | 프로젝트 루트 | `/public/vendor/design-system/loader.js` |
| Vite 등이 `public`을 웹 루트로 매핑 | `public` 폴더의 내용 | `/vendor/design-system/loader.js` |
| 운영 서버가 `public` 폴더 자체를 웹 루트로 사용 | `public` 폴더의 내용 | `/vendor/design-system/loader.js` |

CSS도 같은 규칙을 적용합니다. Live Server의 프로젝트 루트 기준 예제에서는 `./public/vendor/design-system/tokens.css`를 사용합니다.

#### `standalone.js`와 `loader.js`의 차이

- `standalone.js`: Button, Input, Modal 등 모든 UI를 한 번에 등록합니다.
- `loader.js`: `ds-build`가 현재 소스에서 찾은 UI만 등록합니다.
- 두 파일을 동시에 연결하지 않습니다.
- 사용한 UI만 빌드하려면 `standalone.js` 대신 `loader.js`를 사용합니다.

### 기존 HTML 빌드 과정에 연결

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

## 전체 Primary 색상 설정

HTML용 `standalone.js` 또는 `loader.js`가 로드되면 전역 `window.AdminDesignSystem` API를 사용할 수 있습니다. 패키지 스크립트 바로 다음의 module script에서 한 번 설정하면 문서 안의 모든 `ds-*` 요소가 같은 primary 테마를 상속합니다.

```html
<link rel="stylesheet" href="/vendor/design-system/tokens.css" />
<script type="module" src="/vendor/design-system/loader.js"></script>

<script type="module">
  window.AdminDesignSystem.setTheme({
    primary: "#2563eb"
  });
</script>
```

hover 색상을 직접 지정하고 싶을 때만 `primaryHover`를 추가합니다. 생략하면 primary보다 어두운 색을 자동으로 사용합니다.

```js
window.AdminDesignSystem.setTheme({
  primary: "#2563eb",
  primaryHover: "#1d4ed8",
});
```

페이지 일부에만 다른 테마가 필요하면 두 번째 인자로 컨테이너를 전달합니다. 해당 컨테이너 안의 컴포넌트에만 CSS 변수 상속으로 적용됩니다.

```html
<section id="partner-admin">
  <ds-button>파트너 저장</ds-button>
</section>

<script type="module">
  const partnerAdmin = document.getElementById("partner-admin");
  window.AdminDesignSystem.setTheme(
    { primary: "#0f9d58" },
    partnerAdmin,
  );
</script>
```

기본 Purple 테마로 되돌릴 때는 `resetTheme()`을 사용합니다.

```js
window.AdminDesignSystem.resetTheme();
```

React 또는 번들러 환경에서도 같은 API를 선택적으로 import할 수 있습니다.

```ts
import { setTheme } from "@xo-yeon/admin-design-system/theme";

setTheme({ primary: "#2563eb" });
```

## 제공 컴포넌트

외부 라이브러리를 사용하는 Grid·Table·Editor를 제외하고 다음 UI를 제공합니다. React와 기본 HTML에서 같은 기능을 사용합니다.

| 분류 | React | 기본 HTML 태그 | 주요 속성 |
|---|---|---|---|
| 레이아웃 | `SideNavigation` | `<ds-side-navigation>` | `label`, `collapsed`; `brand`·`footer` slot |
| 레이아웃 | `Header` | `<ds-header>` | `heading`, `description`, `menu-button`, `menu-expanded`; `actions` slot |
| 레이아웃 | `Footer` | `<ds-footer>` | `copyright`; `actions` slot |
| 레이아웃 | `Main` | `<ds-main>` | `max-width="none|sm|md|lg"`, `no-padding` |
| 입력 | `Select` | `<ds-select>` | `label`, `name`, `value`, `placeholder`, `required`, `disabled`, `error` |
| 입력 | `DateTime` | `<ds-date-time>` | `mode="date|time|datetime-local"`, `min`, `max`, `value`, `name` |
| 입력 | `DropBox` | `<ds-drop-box>` | `label`, `hint`, `name`, `accept`, `multiple`, `required`, `disabled` |
| 입력 | `Input` | `<ds-input>` | `type`, `label`, `name`, `value`, `placeholder`, `required`, `disabled`, `error` |
| 액션 | `Button` | `<ds-button>` | `variant`, `type`, `disabled` |
| 콘텐츠 | `Card` | `<ds-card>` | `heading`, `description`, `interactive`, `selected`; `footer` slot |
| 콘텐츠 | `List` | `<ds-list>` | `selectable`; 바로 아래 `<li data-value="...">` 사용 |
| 피드백 | `Modal` | `<ds-modal>` | `open`, `heading` |
| 피드백 | `Alert` | `<ds-alert>` | `variant="info|success|warning|danger"`, `heading`, `dismissible` |
| 피드백 | `Spinner` | `<ds-spinner>` | `label`, `size="sm|md|lg"` |

Select의 옵션은 일반 HTML의 `<option>`을 그대로 사용합니다.

```html
<ds-select id="status" label="상태" name="status" placeholder="상태 선택">
  <option value="active">활성</option>
  <option value="inactive">비활성</option>
</ds-select>
```

레이아웃의 named slot은 `slot` 속성으로 전달합니다.

```html
<ds-side-navigation id="navigation">
  <strong slot="brand">Admin</strong>
  <a href="/dashboard">대시보드</a>
  <span slot="footer">관리자 계정</span>
</ds-side-navigation>

<ds-header heading="사용자 관리" description="사용자와 권한을 관리합니다." menu-button>
  <ds-button slot="actions">사용자 추가</ds-button>
</ds-header>
```

## 기본 HTML 이벤트 연결

백엔드 렌더링 페이지에서도 쉽게 연결할 수 있도록 모든 추가 이벤트는 DOM의 `CustomEvent`로 제공합니다. 이벤트는 Shadow DOM 밖으로 전달되고 상위 요소로 버블링하므로 각 컴포넌트에 콜백을 주입하지 않아도 됩니다.

| 컴포넌트 | 이벤트 | `event.detail` |
|---|---|---|
| `<ds-button>`, interactive `<ds-card>` | 표준 `click` | 표준 `MouseEvent` |
| `<ds-input>` | `ds-change` | `{ value, name }` |
| `<ds-select>` | `ds-change` | `{ value, label, name }` |
| `<ds-date-time>` | `ds-change` | `{ value, name, mode }` |
| `<ds-drop-box>` | `ds-change` | `{ files, names, name }` |
| `<ds-list selectable>` | `ds-select` | `{ value, label, index }` |
| `<ds-side-navigation>` | `ds-toggle` | `{ collapsed }` |
| `<ds-header menu-button>` | `ds-menu-toggle` | `{ expanded }` |
| `<ds-modal>` | `ds-close` | `{ reason: "escape" | "backdrop" | "close-button" }` |
| `<ds-alert dismissible>` | `ds-close` | `{ reason: "dismiss" }` |

개별 컴포넌트 또는 상위 컨테이너 하나에 이벤트를 연결할 수 있습니다.

```html
<div id="admin-page">
  <ds-input name="userName" label="사용자 이름"></ds-input>
  <ds-select id="role" name="role" label="권한">
    <option value="admin">관리자</option>
    <option value="viewer">조회자</option>
  </ds-select>
  <ds-button id="save-user">저장</ds-button>
</div>

<script type="module">
  const page = document.getElementById("admin-page");
  const formState = {};

  page.addEventListener("ds-change", (event) => {
    formState[event.detail.name] = event.detail.value;
  });

  page.addEventListener("click", async (event) => {
    if (event.target.closest("#save-user")) {
      await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
    }
  });
</script>
```

입력 계열은 지원 브라우저에서 form-associated Custom Element로 동작하므로 일반 `<form>`과 `FormData`에도 연결할 수 있습니다. JavaScript에서는 각 요소의 `value` 또는 Drop Box의 `files` 프로퍼티를 사용할 수 있습니다.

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

기본 테마는 백오피스 기준 Purple `#7367f0`, 회보라색 본문 `#6f6b7d`, `6px` control radius와 `15px` UI 밀도를 사용합니다. 전체 primary는 `setTheme()`으로, 그 밖의 색상과 글꼴은 `tokens.css`의 `--ds-*` CSS 변수로 재정의할 수 있으며 자세한 시각 기준은 `DESIGN.md`를 참고합니다.
