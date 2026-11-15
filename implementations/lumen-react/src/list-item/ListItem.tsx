import type { MouseEvent, ReactNode } from "react";
import { clx } from "../utils";
import styles from "./list-item.module.css";

export interface ListItemProps {
  /** Row title. Rendered in `body-md`; the row's primary text. */
  title: ReactNode;
  /** Optional secondary description under the title, `body-sm` in `on-surface-variant`. */
  description?: ReactNode;
  /** Optional leading slot (media or icon) at the inline start of the row. */
  leading?: ReactNode;
  /** Optional trailing slot (icon, badge, action hint) at the inline end of the row. */
  trailing?: ReactNode;
  /** Selected state (`list-item-selected`): tonal surface plus a start bar (non-color cue) and `aria-current`. */
  selected?: boolean;
  /** Disabled state: cannot activate, uses disabled tokens. */
  disabled?: boolean;
  /**
   * When set, the row renders a semantic `<a>` that navigates to this URL.
   * When omitted, the row renders a `<button type="button">` that performs an action.
   * Do not put both roles on one row.
   */
  href?: string;
  /** Native anchor `target` attribute. Only meaningful with `href`. */
  target?: "_self" | "_blank" | "_parent" | "_top" | string;
  /** Native anchor `rel` attribute. Only meaningful with `href`. */
  rel?: string;
  /** Click handler for both the link and the button role. */
  onClick?: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  /** Id of the row control. */
  id?: string;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * One compact row of a list (`<ul>`/`<ol>`, typically the `Ul`/`Li` defaults):
 * a destination, option, or action. The component renders the `<li>` itself
 * and fills it with a semantic `<a>` (when `href` is set) or `<button>` —
 * never a fake clickable `<div>`. Anatomy: optional 24px leading slot,
 * title (`body-md`) with optional `body-sm` description, optional 24px
 * trailing slot. Row height is at least `spacing.target`; padding is
 * `spacing.md`. Hover, focus (2px `focus-ring` outline), selected
 * (`list-item-selected`: tonal surface + start bar), and disabled states are
 * built in. Start/end slots mirror for RTL; nondirectional icons stay put.
 */
export function ListItem({
  title,
  description,
  leading,
  trailing,
  selected = false,
  disabled = false,
  href,
  target,
  rel,
  onClick,
  id,
}: ListItemProps) {
  const rowClass = clx(styles.Row, selected && styles.Selected);

  const content = (
    <>
      {leading !== undefined ? <span className={styles.Leading}>{leading}</span> : null}
      <span className={styles.Text}>
        <span className={styles.Title}>{title}</span>
        {description !== undefined ? (
          <span className={styles.Description}>{description}</span>
        ) : null}
      </span>
      {trailing !== undefined ? <span className={styles.Trailing}>{trailing}</span> : null}
    </>
  );

  if (href !== undefined) {
    return (
      <li className={styles.Item}>
        <a
          id={id}
          href={disabled ? undefined : href}
          target={target}
          rel={rel}
          className={rowClass}
          aria-current={selected ? "true" : undefined}
          aria-disabled={disabled || undefined}
          data-disabled={disabled || undefined}
          onClick={(event: MouseEvent<HTMLAnchorElement>) => {
            if (disabled) {
              event.preventDefault();
              return;
            }
            onClick?.(event);
          }}
        >
          {content}
        </a>
      </li>
    );
  }

  return (
    <li className={styles.Item}>
      <button
        type="button"
        id={id}
        className={rowClass}
        aria-current={selected ? "true" : undefined}
        disabled={disabled}
        onClick={onClick}
      >
        {content}
      </button>
    </li>
  );
}
