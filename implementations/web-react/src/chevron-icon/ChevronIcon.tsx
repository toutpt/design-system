import chevronDownSvg from "@toutpt/lumen-icons/chevron-down.svg?raw";
import chevronRightSvg from "@toutpt/lumen-icons/chevron-right.svg?raw";
import styles from "./chevron-icon.module.css";

export type ChevronDirection = "right" | "down";

export interface ChevronIconProps {
  /** Disclosure state: "right" = collapsed, "down" = expanded. Defaults to "right". */
  direction?: ChevronDirection;
  /** Rendered pixel size. Defaults to 16 (dense list/tree rows). */
  size?: number;
  className?: string;
}

const SOURCES: Record<ChevronDirection, string> = {
  right: chevronRightSvg,
  down: chevronDownSvg,
};

/**
 * Chevron disclosure icon rendering the `chevron-right` / `chevron-down`
 * assets from `@toutpt/lumen-icons` (24×24 monoline, `currentColor`) at the
 * requested size. Always decorative: `aria-hidden`. Under an RTL ancestor the
 * glyph is mirrored horizontally (see `chevron-icon.module.css`) so
 * collapsed/expanded semantics hold in both directions.
 */
export function ChevronIcon({ direction = "right", size = 16, className }: ChevronIconProps) {
  return (
    <span
      aria-hidden="true"
      className={className !== undefined ? `${styles.Icon} ${className}` : styles.Icon}
      style={{ inlineSize: size, blockSize: size }}
      dangerouslySetInnerHTML={{ __html: SOURCES[direction] }}
    />
  );
}
