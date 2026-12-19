# react-smiley-rating

A lightweight, accessible **5-smiley-face rating component** for React — like a
star rating, but with real emoji faces 😠🙁😐🙂😄. Every face starts
desaturated (grey); the one the user picks (or hovers) renders in its native,
full color.

[![npm version](https://img.shields.io/npm/v/react-smiley-rating)](https://www.npmjs.com/package/react-smiley-rating)

## Install

```bash
npm install react-smiley-rating
```

React 16.8+ (hooks) and React 17/18/19 are all supported as peer dependencies.

## Usage

```tsx
import { SmileyRating } from "react-smiley-rating";

function FeedbackForm() {
  const [rating, setRating] = useState<number | null>(null);

  return <SmileyRating value={rating} onChange={setRating} showLabel />;
}
```

Uncontrolled (component tracks its own value):

```tsx
<SmileyRating onChange={(value) => console.log("User picked:", value)} />
```

Read-only, for showing a rating someone already gave:

```tsx
<SmileyRating value={4} readOnly />
```

## How the grey → color effect works

The faces are real Unicode emoji (😠 🙁 😐 🙂 😄), so every platform renders
its own native emoji art — Apple, Google, Microsoft, etc. A color emoji glyph
can't be recolored with CSS `color`, so the "grey until picked" look is done
with a CSS `grayscale` filter on the inactive faces, removed on hover/selection.
That means the exact artwork is whatever the visitor's OS/browser ships; the
grey ⇄ color behavior is consistent everywhere.

## Props

| Prop         | Type                                   | Default        | Description                                               |
| ------------ | --------------------------------------- | -------------- | ----------------------------------------------------------- |
| `value`      | `number \| null`                       | —              | Controlled value, 1–5.                                      |
| `defaultValue` | `number \| null`                     | `null`         | Initial value when uncontrolled.                             |
| `onChange`   | `(value: number) => void`              | —              | Called when the user picks a face.                           |
| `disabled`   | `boolean`                              | `false`        | Disables interaction, dims the control.                      |
| `readOnly`   | `boolean`                              | `false`        | Shows the value but blocks changing it.                      |
| `size`       | `number`                               | `40`           | Emoji font size in pixels.                                    |
| `gap`        | `number`                               | `size / 4`     | Space between faces.                                         |
| `labels`     | `[string, string, string, string, string]` | CSAT wording | Custom labels, sad → happy, used for the a11y label and `showLabel`. |
| `showLabel`  | `boolean`                              | `false`        | Shows the hovered/selected face's label under the row.        |
| `name`       | `string`                               | —              | Renders a hidden `<input>` so the value posts with a plain `<form>`. |
| `className` / `style` | — | — | Passed to the outer wrapper. |

## Accessibility

Renders as a `role="radiogroup"` of `role="radio"` buttons, one `aria-label`
per face, roving `tabIndex`, and arrow-key navigation — usable with a
keyboard or a screen reader like a native radio group. Out-of-range or
non-integer `value`s (e.g. `0`, `6`, `2.5`) are treated as "nothing selected"
rather than leaving the group impossible to reach by keyboard.

## Development

```bash
npm install
npm run dev        # Vite demo at the printed localhost URL
npm run typecheck
npm run test        # Vitest + Testing Library
npm run build        # tsup → dist/ (CJS + ESM + .d.ts)
```

## License

MIT
