import {
  createContext,
  useCallback,
  useContext,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { ChevronIcon } from "../chevron-icon";
import styles from "./accordion.module.css";

/** Heading levels a section header may render as. */
export type AccordionHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

type HeaderDirection = "next" | "previous" | "first" | "last";

interface AccordionContextValue {
  openValue: string | null;
  headingLevel: AccordionHeadingLevel;
  toggle: (value: string) => void;
  registerHeader: (value: string, element: HTMLButtonElement | null) => void;
  focusHeader: (fromValue: string, direction: HeaderDirection) => void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

export interface AccordionProps {
  /**
   * Controlled open section value. `null` (or omitted) means every section
   * is collapsed. Only one section can be open at a time.
   */
  value?: string | null;
  /** Uncontrolled initial open section value. Defaults to `null` (all collapsed). */
  defaultValue?: string | null;
  /**
   * Called with the newly open section value after a toggle. Receives `null`
   * when the currently open section is collapsed.
   */
  onValueChange?: (value: string | null) => void;
  /**
   * Heading level (`h1`–`h6`) rendered around each section header so the
   * accordion fits the document outline. Defaults to `3`.
   */
  headingLevel?: AccordionHeadingLevel;
  /** The `AccordionItem` sections of this accordion. */
  children?: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

export interface AccordionItemProps {
  /**
   * Unique value identifying this section. Passed back through
   * `onValueChange` when the section opens.
   */
  value: string;
  /** Visible label rendered inside the header button. Required for accessibility. */
  header: ReactNode;
  /** Panel content, shown while the section is expanded. */
  children?: ReactNode;
  /**
   * Disabled section: cannot be toggled, skipped by arrow-key navigation,
   * and styled with the disabled tokens.
   */
  disabled?: boolean;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * Accordion: a vertically stacked set of collapsible sections. Each section
 * is a heading wrapping a header `<button>` (`aria-expanded`/`aria-controls`)
 * plus a `role="region"` panel. Only one panel is open at a time; toggling the
 * open header collapses it. Space/Enter toggle the focused header, Arrow
 * Up/Down move focus between headers with wrap-around, Home/End jump to the
 * first/last header, and Escape collapses the current panel. A chevron in the
 * header rotates between right (collapsed) and down (expanded) and mirrors in
 * RTL. Disabled sections cannot be toggled.
 *
 * ```tsx
 * <Accordion defaultValue="details">
 *   <AccordionItem value="details" header="Details">…</AccordionItem>
 *   <AccordionItem value="shipping" header="Shipping">…</AccordionItem>
 *   <AccordionItem value="disabled" header="Archive" disabled>…</AccordionItem>
 * </Accordion>
 * ```
 */
export function Accordion({
  value,
  defaultValue,
  onValueChange,
  headingLevel = 3,
  children,
}: AccordionProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string | null>(
    defaultValue ?? null,
  );
  const openValue = isControlled ? (value ?? null) : internalValue;

  const headersRef = useRef<Map<string, HTMLButtonElement>>(new Map());

  const toggle = useCallback(
    (next: string) => {
      const resolved = openValue === next ? null : next;
      if (!isControlled) {
        setInternalValue(resolved);
      }
      onValueChange?.(resolved);
    },
    [openValue, isControlled, onValueChange],
  );

  const registerHeader = useCallback(
    (itemValue: string, element: HTMLButtonElement | null) => {
      if (element) {
        headersRef.current.set(itemValue, element);
      } else {
        headersRef.current.delete(itemValue);
      }
    },
    [],
  );

  // Arrow/Home/End navigation moves focus between enabled header buttons and
  // wraps at the ends. Disabled sections are skipped: a disabled button
  // cannot receive focus.
  const focusHeader = useCallback(
    (fromValue: string, direction: HeaderDirection) => {
      const entries = [...headersRef.current.entries()].filter(
        ([, element]) => !element.disabled,
      );
      if (entries.length === 0) return;
      const index = entries.findIndex(([itemValue]) => itemValue === fromValue);
      let target: [string, HTMLButtonElement];
      if (direction === "first") {
        target = entries[0];
      } else if (direction === "last") {
        target = entries[entries.length - 1];
      } else if (direction === "next") {
        target = entries[(index + 1) % entries.length] ?? entries[0];
      } else {
        target =
          entries[(index - 1 + entries.length) % entries.length] ??
          entries[entries.length - 1];
      }
      target[1].focus();
    },
    [],
  );

  const contextValue: AccordionContextValue = {
    openValue,
    headingLevel,
    toggle,
    registerHeader,
    focusHeader,
  };

  return (
    <AccordionContext.Provider value={contextValue}>
      <div className={styles.Accordion}>{children}</div>
    </AccordionContext.Provider>
  );
}

/**
 * One collapsible section of an `Accordion`: a heading element wrapping the
 * header button and the `role="region"` panel it controls. Rendered inside
 * `<Accordion>`; the open state is coordinated by the parent so that only one
 * section is expanded at a time.
 */
export function AccordionItem({
  value,
  header,
  children,
  disabled = false,
}: AccordionItemProps) {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error("AccordionItem must be rendered inside an <Accordion>.");
  }
  const { openValue, headingLevel, toggle, registerHeader, focusHeader } = context;

  const autoId = useId();
  const headerId = `${autoId}-header`;
  const panelId = `${autoId}-panel`;
  const open = openValue === value;

  const HeadingTag = `h${headingLevel}` as
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6";

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusHeader(value, "next");
        break;
      case "ArrowUp":
        event.preventDefault();
        focusHeader(value, "previous");
        break;
      case "Home":
        event.preventDefault();
        focusHeader(value, "first");
        break;
      case "End":
        event.preventDefault();
        focusHeader(value, "last");
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          toggle(value);
        }
        break;
      default:
        break;
    }
  };

  return (
    <div className={styles.Item} data-open={open || undefined}>
      <HeadingTag className={styles.Heading}>
        <button
          type="button"
          id={headerId}
          ref={(element) => registerHeader(value, element)}
          className={styles.Header}
          aria-expanded={open}
          aria-controls={panelId}
          disabled={disabled}
          onClick={() => toggle(value)}
          onKeyDown={handleKeyDown}
        >
          <span className={styles.Label}>{header}</span>
          <span className={styles.Icon}>
            <ChevronIcon direction={open ? "down" : "right"} size={20} />
          </span>
        </button>
      </HeadingTag>
      <div
        id={panelId}
        role="region"
        aria-labelledby={headerId}
        className={styles.Panel}
      >
        <div className={styles.PanelInner}>
          <div className={styles.Content}>{children}</div>
        </div>
      </div>
    </div>
  );
}
