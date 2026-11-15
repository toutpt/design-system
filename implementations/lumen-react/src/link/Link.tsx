import type {
  ComponentPropsWithoutRef,
  MouseEvent,
  ReactNode,
} from "react";
import styles from "./link.module.css";

export interface LinkProps
  extends Omit<ComponentPropsWithoutRef<"a">, "className" | "style"> {
  /**
   * Link text. Keep it concise and descriptive of the destination; avoid
   * empty or icon-only links without an accessible name.
   */
  children: ReactNode;
  /**
   * Disabled link: removed from the tab order, announced as disabled via
   * `aria-disabled`, and cannot be activated (clicks are prevented). Uses
   * the disabled semantic tokens. A disabled link is generally omitted; keep
   * it only when the unavailable destination must remain visible, and explain
   * why in adjacent text.
   */
  disabled?: boolean;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * Link navigates to a resource or another location. Use a button for an
 * action that does not navigate.
 *
 * Renders a native `<a href>` so browser behavior (open in new tab,
 * copy link, keyboard activation with Enter) is preserved. Opens in the same
 * tab by default; `target`/`rel` pass through untouched. Text is `primary`
 * with an underline in every state so the link is never distinguished by
 * color alone; focus shows a 2px `focus-ring` outline.
 */
export function Link({
  children,
  disabled = false,
  href,
  onClick,
  ...rest
}: LinkProps) {
  return (
    <a
      {...rest}
      href={href}
      className={styles.Link}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        if (disabled) {
          event.preventDefault();
        }
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
