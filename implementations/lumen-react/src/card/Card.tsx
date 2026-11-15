import { useId, type ReactNode } from "react";
import styles from "./card.module.css";

export interface CardProps {
  /**
   * Optional heading content, rendered in an `<h3>` at the top of the card.
   * When provided, the card `<section>` is labelled by this heading
   * (`aria-labelledby`), so the card forms a named region. Place the card in
   * the document so the heading level fits the surrounding outline.
   */
  title?: ReactNode;
  /** Main card content (the body slot between heading and footer). */
  children: ReactNode;
  /**
   * Optional footer slot (actions, metadata, …) pinned to the bottom of the
   * card. Render interactive elements here as real links/buttons; the card
   * itself stays noninteractive.
   */
  footer?: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * A card groups related content into one surface: a semantic `<section>`
 * with an optional `title-md` heading, a body, and an optional footer slot.
 * Resting cards use `surface-container` with a 1px `outline` hairline,
 * `rounded.lg`, and `spacing.lg` padding — no shadow, no hover state, and no
 * pointer affordance, because a card is not interactive unless its contents
 * or a whole-card action (a single link/button) provide one. Focus rings of
 * child controls are preserved: the card never clips overflow.
 */
export function Card({ title, children, footer }: CardProps) {
  const reactId = useId();
  const titleId = `card-title-${reactId}`;

  return (
    <section
      className={styles.Card}
      aria-labelledby={title !== undefined ? titleId : undefined}
    >
      {title !== undefined ? (
        <h3 id={titleId} className={styles.Title}>
          {title}
        </h3>
      ) : null}
      <div className={styles.Content}>{children}</div>
      {footer !== undefined ? <div className={styles.Footer}>{footer}</div> : null}
    </section>
  );
}
