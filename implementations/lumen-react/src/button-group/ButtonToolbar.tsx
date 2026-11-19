import type { ReactNode } from "react";
import styles from "./button-group.module.css";

export interface ButtonToolbarProps {
  /**
   * Accessible name for the toolbar (rendered as `aria-label` on the
   * `role="toolbar"` container). Required: e.g. "Formatting" or
   * "Text tools".
   */
  label: string;
  /** ButtonGroup elements, separated by `spacing.md` inside the toolbar. */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * A toolbar combining several ButtonGroups into one `role="toolbar"`
 * container with the given `aria-label`, with `spacing.md` between groups.
 * Styling lives in button-group.module.css and uses semantic tokens only.
 */
export function ButtonToolbar({ label, children }: ButtonToolbarProps) {
  return (
    <div role="toolbar" aria-label={label} className={styles.Toolbar}>
      {children}
    </div>
  );
}
