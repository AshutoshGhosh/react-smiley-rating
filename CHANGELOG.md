# Changelog

All notable changes to this project are documented in this file.

## [0.1.0] - 2026-12-19

### Added

- Initial release of `SmileyRating`: a 5-face smiley rating component (sad → happy),
  using real native emoji (😠🙁😐🙂😄) desaturated via CSS `grayscale` until
  hovered or selected.
- Controlled (`value` + `onChange`) and uncontrolled (`defaultValue`) modes.
- `readOnly` and `disabled` states.
- Configurable `size`, `gap`, custom `labels`, and an optional `showLabel` caption.
- Hidden `name` input so the value can post with a plain HTML `<form>`.
- Accessible markup: `role="radiogroup"` / `role="radio"`, per-face `aria-label`,
  roving `tabIndex`, and arrow-key navigation. Out-of-range/non-integer values
  are normalized to "nothing selected" instead of leaving the group
  keyboard-unreachable.
- Full test suite (22 tests, Vitest + Testing Library) covering rendering,
  selection, hover, controlled/uncontrolled behavior, readOnly/disabled,
  keyboard navigation, form integration, and edge cases.
- Shipped as CJS + ESM + type declarations, built with `tsup`.
