/**
 * 5 face levels, sad (1) → happy (5), each with its own mouth curve, eye
 * shape and "active" color. Colors only apply when a face is selected or
 * hovered — otherwise every face renders in the shared grey.
 */
export interface FaceSpec {
  level: 1 | 2 | 3 | 4 | 5;
  label: string;
  activeColor: string;
  /** SVG path for the mouth, drawn in a 0..100 x 0..100 viewBox. */
  mouthPath: string;
  /** true = eyebrows angled down (sad/angry), false = relaxed/happy brows */
  frown: boolean;
}

export const GREY = "#BDBDBD";

export const FACES: FaceSpec[] = [
  {
    level: 1,
    label: "Very dissatisfied",
    activeColor: "#F44336",
    mouthPath: "M 30 72 Q 50 56 70 72",
    frown: true,
  },
  {
    level: 2,
    label: "Dissatisfied",
    activeColor: "#FF9800",
    mouthPath: "M 30 68 Q 50 60 70 68",
    frown: true,
  },
  {
    level: 3,
    label: "Neutral",
    activeColor: "#FFC107",
    mouthPath: "M 30 66 L 70 66",
    frown: false,
  },
  {
    level: 4,
    label: "Satisfied",
    activeColor: "#8BC34A",
    mouthPath: "M 30 62 Q 50 72 70 62",
    frown: false,
  },
  {
    level: 5,
    label: "Very satisfied",
    activeColor: "#4CAF50",
    mouthPath: "M 26 58 Q 50 84 74 58",
    frown: false,
  },
];
