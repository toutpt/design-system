import styles from "./badge.module.css";

export interface BadgeProps {
  /**
   * Unread/pending count. When provided and greater than 0, the badge renders
   * the number in a pill; counts above 99 display as "99+". When omitted or
   * 0, no count is rendered.
   */
  count?: number;
  /**
   * Renders a small dot instead of a number, for "something new" without a
   * count. The dot is a visual cue only — pair it with adjacent text so the
   * state is never conveyed by color/shape alone (see spec.md).
   */
  dot?: boolean;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * A small count/status indicator, typically anchored to another element
 * (unread count on a nav item, notification dot). Renders a non-interactive,
 * presentational `<span>`: the count variant is an error-filled pill whose
 * number is itself the non-color cue, and the dot variant is an 8px
 * (`spacing.sm`) circle that the consumer pairs with text. Renders nothing
 * when neither `count` (> 0) nor `dot` is provided.
 */
export function Badge({ count, dot }: BadgeProps) {
  if (typeof count === "number" && count > 0) {
    const label = count > 99 ? "99+" : String(count);
    return <span className={styles.Count}>{label}</span>;
  }
  if (dot) {
    return <span className={styles.Dot} />;
  }
  return null;
}
