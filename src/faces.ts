/**
 * 5 face levels, sad (1) → happy (5), using real Unicode emoji so every
 * platform renders its own native emoji art (Apple/Google/Microsoft/etc.).
 * Each face is shown desaturated (CSS `grayscale`) until it is hovered or
 * selected, at which point it renders in full, native color.
 */
export interface FaceSpec {
  level: 1 | 2 | 3 | 4 | 5;
  label: string;
  emoji: string;
}

export const FACES: FaceSpec[] = [
  { level: 1, label: "Very dissatisfied", emoji: "\u{1F620}" /* 😠 */ },
  { level: 2, label: "Dissatisfied", emoji: "\u{1F641}" /* 🙁 */ },
  { level: 3, label: "Neutral", emoji: "\u{1F610}" /* 😐 */ },
  { level: 4, label: "Satisfied", emoji: "\u{1F642}" /* 🙂 */ },
  { level: 5, label: "Very satisfied", emoji: "\u{1F604}" /* 😄 */ },
];
