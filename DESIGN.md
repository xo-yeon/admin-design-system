# Design System Inspired by Kraken

이 문서는 Admin Design System의 시각적 기준과 컴포넌트 스타일 원칙을 정의한다. 새로운 토큰이나 컴포넌트 스타일을 설계할 때 이 문서를 기본 기준으로 사용한다.

> 이 디자인 시스템은 Kraken의 시각적 특성에서 영감을 받은 독립적인 프로젝트다. 타이포그래피는 오픈소스 글꼴인 Pretendard를 기준으로 하며, 글꼴 파일이 로드되지 않은 환경에서는 아래에 정의된 시스템 fallback font를 사용한다.

## 1. Visual Theme and Atmosphere

The visual direction is a clean, trustworthy interface inspired by a professional crypto exchange. Purple is the commanding brand color and is paired with white surfaces, near-black text, and a cool blue-gray neutral scale.

### Key characteristics

- Kraken Purple (`#7132f5`) as the primary brand color
- Darker purple variants (`#5741d8`, `#5b1ecf`) for borders and deeper emphasis
- Pretendard-based typography with separate display and UI roles
- Near-black (`#101114`) primary text with cool blue-gray neutrals
- Rounded, non-pill buttons with a maximum radius of `12px`
- Whisper-level shadows with low opacity
- Green (`#149e61`) for positive and success states
- White backgrounds and restrained use of decoration

## 2. Color Palette and Roles

### Primary colors

| Token role | Value | Usage |
|---|---:|---|
| Kraken Purple | `#7132f5` | Primary CTA, brand accent, links |
| Purple Dark | `#5741d8` | Button borders, outlined variants |
| Purple Deep | `#5b1ecf` | Deep emphasis and active states |
| Purple Subtle | `rgba(133, 91, 251, 0.16)` | Subtle button and selected backgrounds |
| Near Black | `#101114` | Primary text |

### Neutral colors

| Token role | Value | Usage |
|---|---:|---|
| Cool Gray | `#686b82` | Neutral emphasis and translucent borders |
| Silver Blue | `#9497a9` | Secondary text and muted elements |
| White | `#ffffff` | Primary surface |
| Border Gray | `#dedee5` | Dividers and default borders |

### Semantic colors

| Token role | Value | Usage |
|---|---:|---|
| Green | `#149e61` | Positive and success state |
| Green Subtle | `rgba(20, 158, 97, 0.16)` | Success badge background |
| Green Dark | `#026b3f` | Success badge text |
| Neutral Subtle | `rgba(104, 107, 130, 0.12)` | Neutral badge background |
| Neutral Dark | `#484b5e` | Neutral badge text |

### Token naming guidance

Implement colors as public `--ds-*` CSS variables. Recommended token names:

```css
:root {
  --ds-color-brand: #7132f5;
  --ds-color-brand-dark: #5741d8;
  --ds-color-brand-deep: #5b1ecf;
  --ds-color-brand-subtle: rgb(133 91 251 / 16%);

  --ds-color-text: #101114;
  --ds-color-text-secondary: #9497a9;
  --ds-color-neutral: #686b82;
  --ds-color-border: #dedee5;
  --ds-color-surface: #ffffff;

  --ds-color-success: #149e61;
  --ds-color-success-dark: #026b3f;
  --ds-color-success-subtle: rgb(20 158 97 / 16%);
}
```

Do not introduce a new purple without first extending this document and the public token scale.

## 3. Typography Rules

### Font families

- **Display:** `Pretendard Variable` and `Pretendard`, with Korean-capable system font fallbacks
- **UI and body:** `Pretendard Variable` and `Pretendard`, with the same fallback stack for consistent rendering

```css
:root {
  --ds-font-display: "Pretendard Variable", Pretendard, -apple-system,
    BlinkMacSystemFont, system-ui, Roboto, "Helvetica Neue", "Segoe UI",
    "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif;
  --ds-font-ui: "Pretendard Variable", Pretendard, -apple-system,
    BlinkMacSystemFont, system-ui, Roboto, "Helvetica Neue", "Segoe UI",
    "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif;
}
```

Pretendard is distributed under the SIL Open Font License 1.1. The design system defines its font-family contract through public CSS variables, but does not require a remote CDN. Applications may self-host the Pretendard webfont or override `--ds-font-display` and `--ds-font-ui`; the fallback stack must remain usable when the webfont is not loaded.

### Type hierarchy

| Role | Font | Size | Weight | Line height | Letter spacing |
|---|---|---:|---:|---:|---:|
| Display Hero | Display | `48px` | `700` | `1.17` | `-1px` |
| Section Heading | Display | `36px` | `700` | `1.22` | `-0.5px` |
| Sub-heading | Display | `28px` | `700` | `1.29` | `-0.5px` |
| Feature Title | UI | `22px` | `600` | `1.20` | `normal` |
| Body | UI | `16px` | `400` | `1.38` | `normal` |
| Body Medium | UI | `16px` | `500` | `1.38` | `normal` |
| Button | UI | `16px` | `500–600` | `1.38` | `normal` |
| Caption | UI | `14px` | `400–700` | `1.43–1.71` | `normal` |
| Small | UI | `12px` | `400–500` | `1.33` | `normal` |
| Micro | UI | `7px` | `500` | `1.00` | uppercase |

### Typography guidance

- Use the display family only for hero and section-level headings.
- Use the UI family for controls, navigation, labels, body text, and data-heavy interfaces.
- Maintain negative tracking only on display headings.
- Avoid using the `7px` micro style for essential information or interactive labels.
- Body copy must remain readable when the Pretendard webfont is unavailable.

## 4. Component Styling

### Buttons

All buttons use the UI font and must retain a visible focus state. Buttons use a maximum radius of `12px`; do not turn standard actions into pill buttons.

#### Primary Purple

- Background: `#7132f5`
- Text: `#ffffff`
- Padding: `13px 16px`
- Border radius: `12px`
- Recommended hover: `#5741d8`
- Recommended active: `#5b1ecf`

#### Purple Outlined

- Background: `#ffffff`
- Text: `#5741d8`
- Border: `1px solid #5741d8`
- Border radius: `12px`

#### Purple Subtle

- Background: `rgba(133, 91, 251, 0.16)`
- Text: `#7132f5`
- Padding: `8px`
- Border radius: `12px`

#### White Button

- Background: `#ffffff`
- Text: `#101114`
- Border radius: `10px`
- Shadow: `rgba(0, 0, 0, 0.03) 0 4px 24px`

#### Secondary Gray

- Background: `rgba(148, 151, 169, 0.08)`
- Text: `#101114`
- Border radius: `12px`

#### Button state guidance

- Hover and active states must preserve sufficient text contrast.
- Disabled buttons must look inactive and must not respond to interaction.
- Loading buttons should preserve their width to avoid layout shift.
- Icon-only buttons still follow the radius rule and require an accessible name.

### Badges

#### Success badge

- Background: `rgba(20, 158, 97, 0.16)`
- Text: `#026b3f`
- Border radius: `6px`

#### Neutral badge

- Background: `rgba(104, 107, 130, 0.12)`
- Text: `#484b5e`
- Border radius: `8px`

Badges communicate status and metadata. Do not use badges as buttons unless the component explicitly implements interactive semantics and keyboard behavior.

## 5. Layout Principles

### Spacing scale

Use only values from the following scale unless a component has a documented structural requirement:

```text
1px, 2px, 3px, 4px, 5px, 6px, 8px, 10px, 12px,
13px, 15px, 16px, 20px, 24px, 25px
```

Recommended semantic mapping:

| Role | Value |
|---|---:|
| Hairline gap | `1px–3px` |
| Compact control gap | `4px–8px` |
| Default inline gap | `10px–12px` |
| Control padding | `13px–16px` |
| Section or card gap | `20px–25px` |

### Border radius scale

```text
3px, 6px, 8px, 10px, 12px, 16px, 9999px, 50%
```

- `3px–8px`: badges, small fields, compact elements
- `10px–12px`: buttons and standard controls
- `16px`: cards, panels, and larger surfaces
- `9999px`: tags or explicitly pill-shaped metadata only
- `50%`: circular avatars and icon surfaces only

## 6. Depth and Elevation

Use shadows sparingly. Borders and surface contrast should establish most hierarchy.

| Level | Value | Suggested usage |
|---|---|---|
| Subtle | `rgba(0, 0, 0, 0.03) 0 4px 24px` | Floating cards and white buttons |
| Micro | `rgba(16, 24, 40, 0.04) 0 1px 4px` | Inputs and compact surfaces |

- Do not stack multiple strong shadows.
- Overlays may use a stronger elevation only when needed to separate them from page content.
- Shadow opacity should remain restrained on white surfaces.

## 7. Do and Do Not

### Do

- Use Kraken Purple (`#7132f5`) for primary calls to action and links.
- Apply a `12px` radius to standard buttons.
- Use the display font role for headings and the UI font role for controls and body copy.
- Use white surfaces, near-black text, and the defined cool neutral scale.
- Use green only for positive or success semantics.
- Prefer CSS variables so both React and Shadow DOM builds share the same theme contract.

### Do not

- Do not use pill styling for standard buttons.
- Do not introduce purples outside the documented scale.
- Do not use large, dark shadows as a default elevation treatment.
- Do not rely on Pretendard being installed locally; load it as a webfont when exact typography is required.
- Do not remove Korean-capable system fonts from the fallback stack.
- Do not expose Shadow DOM implementation classes as public theming APIs.

## 8. Responsive Behavior

Use the following reference breakpoints:

| Name | Width |
|---|---:|
| Mobile small | `375px` |
| Mobile large | `425px` |
| Small | `640px` |
| Tablet | `768px` |
| Desktop | `1024px` |
| Desktop large | `1280px` |
| Wide | `1536px` |

### Responsive guidance

- Components should be fluid by default and avoid fixed page-level widths.
- Validate core components at `375px`, `768px`, and `1280px` at minimum.
- Touch targets should remain usable on mobile even when the visual component is compact.
- Modal content must fit within the viewport and remain scrollable when content is long.
- Typography may scale down responsively, but semantic hierarchy must remain intact.

## 9. Agent Prompt Guide

### Quick color reference

- Brand: Kraken Purple (`#7132f5`)
- Dark variant: `#5741d8`
- Deep variant: `#5b1ecf`
- Primary text: Near Black (`#101114`)
- Secondary text: `#9497a9`
- Background: White (`#ffffff`)
- Success: Green (`#149e61`)

### Example component prompts

```text
Create a hero on a white background. Use the display font at 48px,
weight 700, line-height 1.17, and letter-spacing -1px. Add a primary
purple CTA using #7132f5, a 12px radius, and 13px 16px padding.
```

```text
Create a compact success badge using rgba(20,158,97,0.16) for the
background, #026b3f for text, a 6px radius, and the 12px UI text style.
```

```text
Create an outlined secondary action with a white background, #5741d8
text and border, a 12px radius, and a clear keyboard focus state.
```

## 10. Implementation Checklist

When applying this visual system to a component:

- Map every color to an existing `--ds-*` token.
- Use the correct display or UI typography role.
- Select spacing and radius values from the documented scales.
- Implement hover, active, focus, disabled, error, and loading states as applicable.
- Verify color contrast and keyboard operation.
- Add or update the Storybook stories for important visual states.
- Confirm that React CSS and Shadow DOM CSS render consistently.
- Validate at the minimum responsive widths of `375px`, `768px`, and `1280px`.
- Update this document before introducing a new foundational visual token.
