import { useId, useState, type ReactNode } from "react";
import { clx } from "../utils";
import { ChevronIcon } from "../chevron-icon";
import styles from "./accordion-panel.module.css";

export interface AccordionPanelProps {
  /** Section title, rendered uppercase like an IDE side-panel view header. */
  title: ReactNode;
  /** Controlled open state. Leave undefined for uncontrolled usage. */
  open?: boolean;
  /** Initial open state when uncontrolled. Defaults to false. */
  defaultOpen?: boolean;
  /** Called with the next open state on every toggle. */
  onOpenChange?: (open: boolean) => void;
  /** Count badge aligned to the inline end of the header (e.g. pending changes). */
  badge?: ReactNode;
  /** Header action slot (e.g. a "more actions" button). Clicks here do not toggle the panel. */
  actions?: ReactNode;
  /** Panel content, typically TreeItem rows. */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * One collapsible section of a side panel, modeled on the IDE sidebar views
 * (Explorer, Outline, Source Control…): an uppercase `label-md` header button
 * with a chevron (down = expanded, right = collapsed), an optional count
 * badge, and an optional actions slot, above a `role="region"` content area.
 * The header is a real `<button>` inside a heading with `aria-expanded` /
 * `aria-controls`. Sections stack with a hairline divider. No collapse
 * animation, so reduced-motion preferences are respected by default.
 */
export function AccordionPanel({
  title,
  open,
  defaultOpen = false,
  onOpenChange,
  badge,
  actions,
  children,
}: AccordionPanelProps) {
  const reactId = useId();
  const panelId = `accordion-panel-${reactId}`;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isOpen = open !== undefined ? open : uncontrolledOpen;

  const toggle = () => {
    const next = !isOpen;
    if (open === undefined) {
      setUncontrolledOpen(next);
    }
    onOpenChange?.(next);
  };

  return (
    <section className={styles.Panel}>
      <h3 className={styles.Heading}>
        <button
          type="button"
          className={clx(styles.Trigger, "label-md")}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={toggle}
        >
          <ChevronIcon direction={isOpen ? "down" : "right"} />
          <span className={styles.Title}>{title}</span>
          {badge !== undefined ? (
            <span className={clx(styles.Badge, "caption")}>{badge}</span>
          ) : null}
          {actions !== undefined ? (
            <span className={styles.Actions} onClick={(event) => event.stopPropagation()}>
              {actions}
            </span>
          ) : null}
        </button>
      </h3>
      <div id={panelId} role="region" hidden={!isOpen} className={styles.Content}>
        {children}
      </div>
    </section>
  );
}
