import * as React from "react";
import { FaceSpec, GREY } from "./faces";

export interface SmileyFaceProps {
  face: FaceSpec;
  active: boolean;
  size: number;
}

/**
 * One SVG smiley face. Pure presentational — `active` decides whether it
 * renders in its own color or the shared grey.
 */
export function SmileyFace({ face, active, size }: SmileyFaceProps) {
  const color = active ? face.activeColor : GREY;
  const eyeY = 38;
  const eyeR = 5;
  const browY = face.frown ? eyeY - 10 : eyeY - 7;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block", transition: "color 150ms ease" }}
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke={color}
        strokeWidth={6}
        style={{ transition: "stroke 150ms ease" }}
      />
      {/* eyes */}
      <circle cx={35} cy={eyeY} r={eyeR} fill={color} style={{ transition: "fill 150ms ease" }} />
      <circle cx={65} cy={eyeY} r={eyeR} fill={color} style={{ transition: "fill 150ms ease" }} />
      {/* brows, only for the sad end of the scale */}
      {face.frown && (
        <>
          <line
            x1={27}
            y1={browY}
            x2={41}
            y2={browY + 4}
            stroke={color}
            strokeWidth={4}
            strokeLinecap="round"
            style={{ transition: "stroke 150ms ease" }}
          />
          <line
            x1={73}
            y1={browY}
            x2={59}
            y2={browY + 4}
            stroke={color}
            strokeWidth={4}
            strokeLinecap="round"
            style={{ transition: "stroke 150ms ease" }}
          />
        </>
      )}
      {/* mouth */}
      <path
        d={face.mouthPath}
        fill="none"
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
        style={{ transition: "stroke 150ms ease" }}
      />
    </svg>
  );
}
