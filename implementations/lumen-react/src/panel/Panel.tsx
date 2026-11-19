import { useId, type ReactNode } from "react";
import styles from "./panel.module.css";

export interface PanelProps {
  /**
   * Optional heading content, rendered in the heading band at the top of the
   * panel. May be plain text or a heading element (`h1`–`h6`); the heading
   * band normalizes the font size regardless of the heading level used.
   * When a title is provided via `title`, the panel `<section>` is labelled by
   * that title (`aria-labelledby`), so the panel forms a named region.
   */
  heading?: ReactNode;
  /**
   * Optional title rendered as an `<h3>` inside the heading band. When
   * provided, the panel `<section>` is labelled by this heading. Place the
   * panel in the document so the heading level fits the surrounding outline.
   */
  title?: ReactNode;
  /** Main panel content (the body slot below the heading band). */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * A panel groups related content into one surface with a visually distinct
 * heading band separated from the body by a border: a semantic `<section>`
 * with an optional heading band (plain text or a normalized `title-md`
 * heading) and a body. Resting panels use `surface-container` with a 1px
 * `outline` hairline, `rounded.lg`, and `spacing.lg` padding — no shadow, no
 * hover state, and no pointer affordance, because a panel is not interactive
 * unless its contents provide an action. Focus rings of child controls are
 * preserved: the panel never clips overflow.
 */
export function Panel({ heading, title, children }: PanelProps) {
  const reactId = useId();
  const titleId = `panel-title-${reactId}`;

  return (
    <section
      className={styles.Panel}
      aria-labelledby={title !== undefined ? titleId : undefined}
    >
      {heading !== undefined || title !== undefined ? (
        <div className={styles.Heading}>
          {title !== undefined ? (
            <h3 id={titleId} className={styles.Title}>
              {title}
            </h3>
          ) : (
            heading
          )}
        </div>
      ) : null}
      <div className={styles.Body}>{children}</div>
    </section>
  );
}
