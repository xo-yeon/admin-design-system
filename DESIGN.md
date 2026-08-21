# Admin Design System Visual Guide

이 문서는 Admin Design System의 공개 시각 언어와 컴포넌트 스타일 원칙을 정의한다. 색상·밀도·레이아웃은 `cookierunbraverse.com_backoffice-main`의 실제 백오피스 화면과 `theme-default` 스타일을 기준으로 정리했다.

참고 프로젝트의 UI 구조와 수치를 디자인 시스템에 맞게 재해석하며, 원본 템플릿의 클래스나 Bootstrap 구현에는 의존하지 않는다. React와 Vanilla HTML 모두 아래 `--ds-*` 공개 토큰과 동일한 컴포넌트 CSS를 사용한다.

## 1. Visual Direction

데이터와 관리 기능을 빠르게 탐색할 수 있는 밝고 조밀한 백오피스 UI를 지향한다.

- 연한 회보라색 캔버스(`#f8f7fa`) 위에 흰색 패널을 배치한다.
- 주요 액션과 현재 선택 상태에는 보라색(`#7367f0`)을 사용한다.
- 본문은 부드러운 회보라색(`#6f6b7d`), 제목은 더 진한 색(`#5d596c`)으로 구분한다.
- 컨트롤은 `15px` 중심의 조밀한 밀도와 `6px` 반경을 사용한다.
- 카드, 헤더, 사이드바는 얕고 넓은 보라색 계열 그림자로 구분한다.
- 장식보다 폼, 목록, 상태, 액션의 정보 위계를 우선한다.

## 2. Reference Scope

아래 파일을 주요 근거로 사용한다.

- `src/views/root.html`: 사이드바, 분리형 헤더, 메인, 푸터 구조
- `public/assets/vendor/css/rtl/core.css`: 타이포그래피, 폼, 카드, 모달, 목록의 기본 수치
- `public/assets/vendor/css/rtl/theme-default.css`: 기본 테마 색상과 활성 메뉴 표현
- `public/scss/_components/_variables.scss`: `260px` 사이드바, `84px` 축소 폭, `62px` 헤더

참고 프로젝트가 `Public Sans`를 사용하더라도 이 디자인 시스템은 기존 공개 계약에 따라 Pretendard를 유지한다. 한국어 가독성과 폰트 미로딩 환경을 고려한 시스템 fallback도 유지한다.

## 3. Color System

### Brand and surfaces

| Role | Value | Usage |
|---|---:|---|
| Primary | `#7367f0` | 주요 버튼, 링크, 포커스, 선택 상태 |
| Primary hover | `#685dd8` | hover와 강조 상태 |
| Primary active | `#5f55c8` | pressed 상태 |
| Primary subtle | `#e9e7fd` | subtle 버튼, 아이콘 배경 |
| Primary soft | `#f4f3fe` | hover, 선택 후보 배경 |
| Canvas | `#f8f7fa` | 페이지 전체 배경 |
| Surface | `#ffffff` | 카드, 헤더, 사이드바, 폼 |

### Text and neutral

| Role | Value | Usage |
|---|---:|---|
| Heading | `#5d596c` | 제목, 강조 텍스트 |
| Body | `#6f6b7d` | 본문, 기본 컨트롤 텍스트 |
| Secondary | `#a5a3ae` | 설명, placeholder, 비활성 텍스트 |
| Neutral | `#a8aaae` | 중립 상태와 보조 요소 |
| Border | `#dbdade` | 필드, 목록, 구분선 |
| Disabled | `#f2f2f3` | 비활성 컨트롤 배경 |

### Semantic

| State | Solid | Subtle |
|---|---:|---:|
| Success | `#28c76f` | `#ddf6e8` |
| Info | `#00cfe8` | `#d6f7fb` |
| Warning | `#ff9f43` | `#fff0e1` |
| Danger | `#ea5455` | `#fce4e4` |

색상은 반드시 `src/styles/tokens.css`의 `--ds-*` 변수로 제공한다. 컴포넌트 CSS에는 Shadow DOM 단독 로딩을 위한 동일 값의 fallback을 둔다.

### Primary 테마 공개 계약

- 소비자는 HTML에서 `window.AdminDesignSystem.setTheme({ primary })`를 한 번 호출해 문서 전체 primary를 바꿀 수 있다.
- `primary` 변경 시 primary hover, deep, subtle, soft와 focus ring도 함께 파생되어야 한다.
- hover 색을 브랜드 가이드에 정확히 맞춰야 하면 `primaryHover`를 선택적으로 받는다.
- 두 번째 인자로 컨테이너를 전달하면 CSS 변수 상속을 이용한 영역별 테마를 지원한다.
- `resetTheme()`은 API가 인라인으로 설정한 값을 제거하고 `tokens.css`의 기본 Purple 테마로 복구한다.
- 컴포넌트별 색상 속성을 추가하지 않는다. 모든 `ds-*` 요소는 같은 공개 토큰을 사용한다.

## 4. Typography

### Font stack

```css
--ds-font-ui: "Pretendard Variable", Pretendard, -apple-system,
  BlinkMacSystemFont, system-ui, Roboto, "Helvetica Neue", "Segoe UI",
  "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif;
```

별도의 원격 폰트를 강제하지 않는다. 정확한 Pretendard 렌더링이 필요한 소비자는 폰트를 self-host하거나 `--ds-font-ui`를 재정의할 수 있다.

### Type scale

| Role | Size | Weight | Line height |
|---|---:|---:|---:|
| Page heading | `24px` | `500–600` | `1.37` |
| Section heading | `20px` | `500` | `1.37` |
| Card / modal heading | `18px` | `500` | `1.37–1.47` |
| Body / control | `15px` | `400–500` | `1.47` |
| Caption | `14px` | `400–500` | `1.47` |
| Form label | `13px` | `500` | `1.5` |
| Small metadata | `12px` | `400–500` | `1.5` |

- 데이터 화면에서 과도하게 큰 제목을 사용하지 않는다.
- 버튼과 입력은 기본 `15px`를 사용한다.
- 제목과 본문은 색상과 굵기로 구분하며 과도한 negative tracking을 사용하지 않는다.

## 5. Density, Spacing, and Radius

### Spacing scale

```text
2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px,
20px, 24px, 32px
```

| Usage | Value |
|---|---:|
| Label to control | `4px` |
| Compact inline gap | `8px–10px` |
| Button group | `8px–12px` |
| Card inner padding | `24px` |
| Main content padding | `24px` |

### Radius scale

| Token | Value | Usage |
|---|---:|---|
| Extra small | `4px` | 작은 버튼, badge |
| Default | `6px` | 버튼, 입력, 카드, 헤더, 모달 |
| Large | `8px` | 특별히 큰 surface에만 사용 |
| Pill | `9999px` | badge나 상태 표시 전용 |
| Circle | `50%` | avatar, 원형 아이콘 전용 |

표준 버튼과 카드에 `12px` 이상의 둥근 반경을 사용하지 않는다.

## 6. Elevation

| Level | Value | Usage |
|---|---|---|
| Micro | `0 2px 4px rgb(165 163 174 / 30%)` | 헤더, 버튼, 사이드바 |
| Card | `0 4px 18px rgb(75 70 92 / 10%)` | 카드와 패널 |
| Modal | `0 5px 20px rgb(75 70 92 / 40%)` | 모달 |

- 필드에는 기본 그림자를 넣지 않고 경계선으로 구분한다.
- 카드 기본 border는 투명하게 유지하고 그림자로 surface를 구분한다.
- 선택/포커스 상태에서는 색상 또는 focus ring을 사용하며 그림자를 중첩하지 않는다.

## 7. Layout Components

### Side navigation

- 펼침 너비: `260px`
- 축소 너비: `84px`
- 흰색 surface와 micro shadow
- 메뉴 링크: `15px`, 세로 padding `8px`, 반경 `6px`
- hover: `#f8f8f8`
- 현재 항목: 보라색 gradient와 흰색 텍스트
- 데스크톱 기준 `1200px` 아래에서는 제품 레이아웃이 off-canvas 또는 숨김 정책을 결정한다.

### Header

- 높이: `62px`
- 콘텐츠에서 `16px 24px` 떨어진 detached surface
- 반투명 흰색, `6px` 반경, micro shadow, 약한 blur
- 화면 제목은 `18px/500`; 설명은 `13px`

### Main

- 캔버스는 `#f8f7fa`
- 기본 콘텐츠 padding은 `24px`, 모바일은 `16px`
- 데이터 화면은 유동 너비를 우선하고 필요할 때만 `--ds-layout-content-max`를 사용한다.

### Footer

- 기본 높이 `56px`
- 캔버스에 자연스럽게 이어지는 투명 배경
- `13px` 보조 텍스트 사용

## 8. Component Rules

### Button

- 기본 높이: `38px`
- padding: `9px 20px`
- 글자: `15px/500`
- 반경: `6px`
- Primary: `#7367f0`, hover `#685dd8`, active `#5f55c8`
- Outlined hover는 `#f4f3fe`; subtle 배경은 `#e9e7fd`
- disabled opacity는 `0.65`

### Input, DateTime, Select

- 기본 높이: `38px`
- padding: `7px 14px`
- 글자: `15px`; label은 `13px/500`
- border: `1px solid #dbdade`
- focus: `#7367f0` border와 16% focus ring
- 기본 shadow는 사용하지 않는다.
- disabled 배경은 `#f2f2f3`

### Card

- 흰색 surface, `6px` 반경, 기본 border 없음
- shadow: Card elevation
- header/body/footer의 기본 padding은 `24px`
- 제목 `18px/500`, 설명 `13px`
- interactive hover는 1px 상승과 보라색 border를 허용한다.

### List

- border와 반경 `6px`
- 항목 padding `9px 20px`
- hover는 `#f4f3fe` 배경과 primary 텍스트
- 선택형 목록은 마우스와 Enter/Space 키를 모두 지원한다.

### Alert

- padding `11px 14px`, 반경 `6px`
- semantic solid 색상을 텍스트에, subtle 색상을 배경과 border에 사용한다.
- danger와 warning은 `role="alert"`; info와 success는 `role="status"`를 유지한다.

### DropBox

- 최소 높이 `160px`, `6px` 반경, dashed border
- hover와 drag 상태에 primary border와 `#f4f3fe` 배경 사용
- 파일 이름은 primary 색상으로 강조한다.

### Modal

- 기본 너비 `560px`, padding `24px`, 반경 `6px`
- 헤더와 footer에 불필요한 divider를 두지 않는다.
- 배경은 `rgb(75 70 92 / 48%)`; modal elevation을 사용한다.
- 긴 콘텐츠는 viewport 안에서 스크롤되어야 한다.

## 9. Responsive Breakpoints

참고 백오피스와 Bootstrap 레이아웃에 맞춰 다음 값을 기준으로 검증한다.

| Name | Width |
|---|---:|
| Mobile | `375px` |
| Small | `576px` |
| Tablet | `768px` |
| Desktop | `992px` |
| Navigation collapse | `1200px` |
| Wide | `1400px` |

모든 공개 컴포넌트는 최소 `375px`, `768px`, `1280px`에서 overflow와 접근성을 확인한다.

## 10. Do and Do Not

### Do

- 관리 화면의 정보 밀도에 맞는 `15px` 컨트롤과 `6px` 반경을 사용한다.
- 캔버스, surface, heading, body 색상 역할을 분리한다.
- 선택·포커스·주요 액션에만 primary를 집중한다.
- Pretendard와 한국어 system fallback을 유지한다.
- React와 Shadow DOM이 동일한 CSS 원본을 공유하게 한다.

### Do not

- Kraken 명칭이나 이전 `#7132f5` 색상에 의존하지 않는다.
- 표준 컨트롤을 pill 또는 큰 마케팅 UI처럼 만들지 않는다.
- 입력 필드마다 그림자를 추가하지 않는다.
- Bootstrap/Vuexy 내부 클래스 이름을 공개 API로 노출하지 않는다.
- 참고 프로젝트의 CSS를 그대로 복사하거나 런타임 의존성으로 추가하지 않는다.

## 11. Implementation Checklist

- 모든 색상과 크기가 공개 `--ds-*` 토큰 또는 명시적인 컴포넌트 구조 값에 매핑되어 있는가?
- hover, active, focus, disabled, error 상태가 정의되어 있는가?
- `ds-*` Shadow DOM에서도 token fallback이 적용되는가?
- React와 Vanilla HTML에서 동일한 밀도와 시각 결과가 나오는가?
- Storybook의 기본 canvas가 `#f8f7fa`로 설정되어 있는가?
- `375px`, `768px`, `1280px`에서 레이아웃이 깨지지 않는가?
- 공개 토큰 또는 사용법이 바뀌면 README도 함께 갱신했는가?
