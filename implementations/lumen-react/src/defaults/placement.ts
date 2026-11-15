export type FloatingSide = "top" | "right" | "bottom" | "left";
export type FloatingAlign = "start" | "center" | "end";

/** Preferred placement relative to the reference element, e.g. "top" or "bottom-start". */
export type Placement = FloatingSide | `${FloatingSide}-${FloatingAlign}`;

export function toSideAlign(placement: Placement): {
  side: FloatingSide;
  align: FloatingAlign;
} {
  const [side, align = "center"] = placement.split("-") as [
    FloatingSide,
    FloatingAlign?,
  ];
  return { side, align };
}
