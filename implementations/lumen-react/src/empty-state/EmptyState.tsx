import { useId, type ReactNode } from "react";
import styles from "./empty-state.module.css";

export interface EmptyStateProps {
  /**
   * Optional decorative icon glyph (a 48px icon). Redundant with the visible
   * title and description, so the icon container is `aria-hidden`.
   */
  icon?: ReactNode;
  /**
   * Headline of the empty state, rendered as an `<h2>` with the
   * `headline-sm` role. The empty-state `<section>` is labelled by this
   * heading (`aria-labelledby`), so it forms a named region. Place the
   * component in the document so the heading level fits the surrounding
   * outline.
   */
  title: ReactNode;
  /** Description text under the title (`body-md`, `on-surface-variant`). */
  children: ReactNode;
  /**
   * Optional action slot (for example a Button), rendered under the
   * description. Render interactive elements as real links/buttons; the
   * empty state itself stays noninteractive.
   */
  action?: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * A placeholder shown when a region has no content to display (for example
 * "select a conversation"). A semantic `<section>` labelled by its `<h2>`
 * title, rendering a centered column: optional 48px decorative icon in
 * `primary`, a `headline-sm` title in `on-surface`, a `body-md` description
 * in `on-surface-variant`, and an optional action slot. Padding is
 * `spacing.3xl` with `spacing.lg` gaps. The empty state is a presentational
 * region: it is not interactive itself and carries no focus or pointer
 * affordance; any action is a real control placed in the `action` slot.
 */
export function EmptyState({ icon, title, children, action }: EmptyStateProps) {
  const reactId = useId();
  const titleId = `empty-state-title-${reactId}`;

  return (
    <section className={styles.EmptyState} aria-labelledby={titleId}>
      {icon !== undefined ? (
        <span className={styles.Icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <h2 id={titleId} className={styles.Title}>
        {title}
      </h2>
      <div className={styles.Description}>{children}</div>
      {action !== undefined ? <div className={styles.Action}>{action}</div> : null}
    </section>
  );
}
