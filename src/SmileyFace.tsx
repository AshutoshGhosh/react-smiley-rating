import * as React from "react";
import { FaceSpec } from "./faces";

export interface SmileyFaceProps {
  face: FaceSpec;
  active: boolean;
  size: number;
}

/**
 * One native-emoji smiley face. Pure presentational — `active` decides
 * whether it renders in full color or desaturated grey.
 */
export function SmileyFace({ face, active, size }: SmileyFaceProps) {
  return (
    <span
      role="img"
      aria-hidden="true"
      style={{
        display: "inline-block",
        fontSize: size,
        lineHeight: 1,
        // Real emoji glyphs are always full-color — we fake the "grey until
        // picked" look with a grayscale filter instead of a tint, since you
        // cannot recolor a native color-emoji glyph with `color`.
        filter: active ? "none" : "grayscale(100%)",
        opacity: active ? 1 : 0.45,
        transform: active ? "scale(1)" : "scale(0.92)",
        transition: "filter 150ms ease, opacity 150ms ease, transform 150ms ease",
      }}
    >
      {face.emoji}
    </span>
  );
}
