import styles from "./divider.module.css";

export interface DividerProps {
  /**
   * Direction of the separator. `"horizontal"` (default) renders a native
   * `<hr>`; `"vertical"` renders a `<div role="separator">` with
   * `aria-orientation="vertical"`.
   */
  orientation?: "horizontal" | "vertical";
  /**
   * Optional accessible name for the separator (`aria-label`). When
   * provided, the separator is exposed to assistive technology with that
   * name; without it the separator is unnamed.
   */
  label?: string;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * A hairline separator between sections of content. Non-interactive: it is
 * not focusable, has no hover/pressed state, and is not in the tab order.
 * Horizontal (the default) renders a native `<hr>`, which carries implicit
 * `role="separator"` with `aria-orientation="horizontal"`; vertical renders
 * a `<div role="separator" aria-orientation="vertical">`. The optional
 * `label` prop sets the accessible name. The hairline is
 * `outline-width` thick in `colors.outline`, with `spacing.sm` block margin
 * on the horizontal variant.
 */
export function Divider({ orientation = "horizontal", label }: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label={label}
        className={styles.Vertical}
      />
    );
  }

  return <hr aria-label={label} className={styles.Horizontal} />;
}
