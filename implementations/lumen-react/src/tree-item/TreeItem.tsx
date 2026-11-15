import type { CSSProperties, ReactNode } from "react";
import { clx } from "../utils";
import { ChevronIcon } from "../chevron-icon";
import styles from "./tree-item.module.css";

export interface TreeItemProps {
  /** Row label. */
  label: ReactNode;
  /** Zero-based nesting depth; each level indents one `spacing.md`. */
  depth?: number;
  /** Shows a chevron disclosure triangle and exposes `aria-expanded`. */
  expandable?: boolean;
  /** Expanded state of the disclosure chevron (down = expanded). */
  expanded?: boolean;
  /** Selected row: tonal surface plus a start bar (non-color cue). */
  selected?: boolean;
  /** Leading icon slot (file/folder glyph). Decorative next to the label. */
  icon?: ReactNode;
  /** Trailing slot: badges, counts, inline actions. */
  trailing?: ReactNode;
  /** Disclosure toggle (folders). Used for row activation when no `onClick`. */
  onToggle?: () => void;
  /** Row activation (files). Takes precedence over `onToggle` when both are set. */
  onClick?: () => void;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * One row of a side-panel tree, modeled on the IDE explorer rows: chevron
 * disclosure (or an alignment spacer for leaf rows), leading icon, label,
 * and a trailing slot for badges/actions. Renders a real `<button>` whenever
 * `onClick`/`onToggle` is provided — never a fake clickable `<div>`. Row
 * height is `spacing.target`; indentation is `depth × spacing.md`.
 */
export function TreeItem({
  label,
  depth = 0,
  expandable = false,
  expanded = false,
  selected = false,
  icon,
  trailing,
  onToggle,
  onClick,
}: TreeItemProps) {
  const interactive = onClick !== undefined || onToggle !== undefined;
  const rowStyle = { "--tree-item-depth": depth } as CSSProperties;

  const content = (
    <>
      {expandable ? (
        <span className={styles.Chevron}>
          <ChevronIcon direction={expanded ? "down" : "right"} />
        </span>
      ) : (
        <span className={styles.ChevronSpacer} aria-hidden="true" />
      )}
      {icon !== undefined ? <span className={styles.Leading}>{icon}</span> : null}
      <span className={clx(styles.Label, "truncate")}>{label}</span>
      {trailing !== undefined ? <span className={styles.Trailing}>{trailing}</span> : null}
    </>
  );

  const rowClass = clx(
    styles.Row,
    interactive && styles.Interactive,
    selected && styles.Selected,
    "body-sm",
  );

  if (interactive) {
    return (
      <button
        type="button"
        className={rowClass}
        style={rowStyle}
        aria-expanded={expandable ? expanded : undefined}
        aria-current={selected ? "true" : undefined}
        onClick={onClick ?? onToggle}
      >
        {content}
      </button>
    );
  }
  return (
    <div className={rowClass} style={rowStyle}>
      {content}
    </div>
  );
}
