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

/**
 * Expansion mode: `"single"` allows only one open section at a time (toggling
 * the open section collapses it); `"multiple"` allows every section to be
 * open at once.
 */
export type AccordionType = "single" | "multiple";

/** Open-section value: a single section value, a list of open sections, or none. */
export type AccordionValue = string | string[] | null;

/**
 * Layout variant: `"default"` sizes sections by their content;
 * `"contained"` is for accordions inside a bounded container (fixed height
 * or a flex-limited parent) and keeps every section header visible without
 * scrolling.
 */
export type AccordionVariant = "default" | "contained";

type HeaderDirection = "next" | "previous" | "first" | "last";

interface AccordionContextValue {
  openValues: string[];
  headingLevel: AccordionHeadingLevel;
  toggle: (value: string) => void;
  registerHeader: (value: string, element: HTMLButtonElement | null) => void;
  focusHeader: (fromValue: string, direction: HeaderDirection) => void;
}

function toArray(value: AccordionValue | undefined): string[] {
  if (value == null) return [];
  return Array.isArray(value) ? value : [value];
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

export interface AccordionProps {
  /**
   * Expansion mode. `"single"` (default) allows only one open section at a
   * time; `"multiple"` lets every section be open at once.
   */
  type?: AccordionType;
  /**
   * Controlled open section value: a single value in `"single"` mode, a list
   * of values in `"multiple"` mode. `null` (or omitted) means every section
   * is collapsed.
   */
  value?: AccordionValue;
  /**
   * Uncontrolled initial open section value. Defaults to `null` (all
   * collapsed).
   */
  defaultValue?: AccordionValue;
  /**
   * Called with the newly open section value after a toggle: a single value
   * (or `null`) in `"single"` mode, a list of values in `"multiple"` mode.
   */
  onValueChange?: (value: AccordionValue) => void;
  /**
   * Heading level (`h1`–`h6`) rendered around each section header so the
   * accordion fits the document outline. Defaults to `3`.
   */
  headingLevel?: AccordionHeadingLevel;
  /**
   * Layout variant. `"default"` (default) sizes sections by their content.
   * `"contained"` is for accordions inside a bounded container (fixed height
   * or a flex-limited parent): the root fills that container and never
   * scrolls itself, collapsed sections keep their natural header height,
   * open sections share the leftover vertical space equally, and only the
   * open panels' content region scrolls — so every section header stays
   * visible no matter how tall the open panels' content is. With an
   * unbounded (auto-height) parent the variant degrades gracefully to the
   * default content-sized layout.
   */
  variant?: AccordionVariant;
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
 * plus a `role="region"` panel. With the default `type="single"` only one
 * panel is open at a time and toggling the open header collapses it; with
 * `type="multiple"` every panel can be open at once. Space/Enter toggle the
 * focused header, Arrow Up/Down move focus between headers with wrap-around,
 * Home/End jump to the first/last header, and Escape collapses the current
 * panel. A chevron in the header rotates between right (collapsed) and down
 * (expanded) and mirrors in RTL. Disabled sections cannot be toggled.
 *
 * ```tsx
 * <Accordion defaultValue="details">
 *   <AccordionItem value="details" header="Details">…</AccordionItem>
 *   <AccordionItem value="shipping" header="Shipping">…</AccordionItem>
 *   <AccordionItem value="disabled" header="Archive" disabled>…</AccordionItem>
 * </Accordion>
 *
 * <Accordion type="multiple" defaultValue={["details", "shipping"]}>
 *   …
 * </Accordion>
 *
 * <Accordion variant="contained" type="multiple" defaultValue={["details"]}>
 *   …
 * </Accordion>
 * ```
 */
export function Accordion({
  type = "single",
  value,
  defaultValue,
  onValueChange,
  headingLevel = 3,
  variant = "default",
  children,
}: AccordionProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string[]>(() =>
    toArray(defaultValue),
  );
  const openValues = isControlled ? toArray(value) : internalValue;

  const headersRef = useRef<Map<string, HTMLButtonElement>>(new Map());

  const toggle = useCallback(
    (next: string) => {
      const resolved =
        type === "multiple"
          ? openValues.includes(next)
            ? openValues.filter((item) => item !== next)
            : [...openValues, next]
          : openValues.includes(next)
            ? []
            : [next];
      if (!isControlled) {
        setInternalValue(resolved);
      }
      onValueChange?.(type === "multiple" ? resolved : (resolved[0] ?? null));
    },
    [type, openValues, isControlled, onValueChange],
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
    openValues,
    headingLevel,
    toggle,
    registerHeader,
    focusHeader,
  };

  const rootClassName =
    variant === "contained"
      ? `${styles.Accordion} ${styles.Contained}`
      : styles.Accordion;

  return (
    <AccordionContext.Provider value={contextValue}>
      <div className={rootClassName}>{children}</div>
    </AccordionContext.Provider>
  );
}

/**
 * One collapsible section of an `Accordion`: a heading element wrapping the
 * header button and the `role="region"` panel it controls. Rendered inside
 * `<Accordion>`; the open state is coordinated by the parent — one section at
 * a time in `"single"` mode, any number in `"multiple"` mode.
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
  const { openValues, headingLevel, toggle, registerHeader, focusHeader } = context;

  const autoId = useId();
  const headerId = `${autoId}-header`;
  const panelId = `${autoId}-panel`;
  const open = openValues.includes(value);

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
