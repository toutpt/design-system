import styles from "./status-dot.module.css";

export type StatusDotVariant = "success" | "alert" | "info" | "warning";

export interface StatusDotProps {
  /**
   * The state the dot communicates: `success` (e.g. online), `alert`
   * (e.g. error or needs attention), `info` (e.g. new) or `warning`.
   * Maps to the `success`, `error`, `info` and `warning` semantic colors.
   * Defaults to `info`.
   */
  variant?: StatusDotVariant;
  /**
   * Accessible name for the state (e.g. "Online"). When provided the dot is
   * exposed as an image with this name; when omitted the dot is decorative
   * and hidden from assistive technology, so pair it with adjacent text.
   */
  label?: string;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * A small colored circle that indicates a state: green for online, red for
 * alert, blue for new, amber for warning. Non-interactive and presentational.
 * Color alone must not carry the state: provide `label` or place the dot next
 * to text that names the state.
 *
 * @example
 * // Decorative: the adjacent text carries the state
 * <StatusDot variant="success" /> Online
 *
 * @example
 * // Standalone: `label` carries the state
 * <StatusDot variant="alert" label="Alert" />
 */
export function StatusDot({ variant = "info", label }: StatusDotProps) {
  return (
    <span
      className={styles.StatusDot}
      data-variant={variant}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    />
  );
}
