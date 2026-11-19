import type { ReactNode } from "react";
import styles from "./button-group.module.css";

export interface ButtonGroupProps {
  /**
   * Accessible name for the group (rendered as `aria-label` on the
   * `role="group"` container). Required: a group of related actions must be
   * announced as one unit, e.g. "Text alignment" or "Pagination".
   */
  label: string;
  /** Button elements. They render flush: no gap, merged borders, rounded outer corners only. */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * A group of related buttons rendered as one segmented control: a
 * `role="group"` container with the given `aria-label`. Adjacent buttons have
 * no gap and collapsed (single) borders; only the first button's leading
 * corners and the last button's trailing corners are rounded. The focused
 * button draws its focus ring inside its own box (negative outline offset),
 * so it is never clipped by the flush neighboring button. Styling lives in
 * button-group.module.css and uses semantic tokens only.
 */
export function ButtonGroup({ label, children }: ButtonGroupProps) {
  return (
    <div role="group" aria-label={label} className={styles.Group}>
      {children}
    </div>
  );
}
