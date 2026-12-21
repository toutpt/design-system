import type { ReactNode } from "react";
import { Button, type ButtonProps } from "../defaults/button";
import { SpinnerIcon } from "../button/SpinnerIcon";
import styles from "./icon-button.module.css";

/** Visual variants, matching the Button component. */
export type IconButtonVariant =
  | "primary"
  | "secondary"
  | "quiet"
  /**
   * @deprecated Use "quiet" instead. "tertiary" is automatically rendered as
   * "quiet" and will be removed in a future major release.
   */
  | "tertiary";

export interface IconButtonProps
  extends Omit<
    ButtonProps,
    "type" | "children" | "aria-label" | "className" | "style"
  > {
  /**
   * Concise accessible name describing the action (e.g. "Delete item").
   * Required because an icon button has no visible text label. If the action
   * needs supplementary clarification, provide a tooltip — never as the
   * accessible name.
   */
  "aria-label": string;
  /**
   * The icon glyph (20px). Decorative to assistive technology: it is wrapped
   * in an aria-hidden container, so the accessible name comes from
   * `aria-label` alone.
   */
  children: ReactNode;
  /**
   * Visual variant matching Button: "secondary" (surface-container fill with
   * a strong outline, default), "primary" (filled), or "quiet" (no border,
   * default body background with the default body text color).
   */
  variant?: IconButtonVariant;
  /**
   * Loading state: replaces the icon with a spinner while keeping the
   * accessible name and the full target size. A loading icon button sets
   * `aria-busy` and cannot be activated.
   */
  loading?: boolean;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * IconButton — a compact action without a visible text label.
 *
 * Renders a native `<button type="button">` (composed from the defaults
 * Button) whose only content is a decorative icon. The accessible name is
 * the required `aria-label`; Space and Enter activate; the minimum target is
 * `spacing.target` square; hover/pressed/disabled states use semantic tokens
 * and the keyboard focus ring is always visible. While `loading`, a spinner
 * replaces the icon, `aria-busy` is set, and the button cannot activate.
 */
export function IconButton({
  variant = "secondary",
  children,
  loading = false,
  disabled,
  ...props
}: IconButtonProps) {
  // Deprecated "tertiary" is auto-migrated to "quiet".
  const resolvedVariant = variant === "tertiary" ? "quiet" : variant;
  return (
    <span className={styles.IconButton} data-variant={resolvedVariant}>
      <Button
        {...props}
        type="button"
        data-loading={loading || undefined}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
      >
        {loading ? (
          <span className={styles.Spinner} aria-hidden="true">
            <SpinnerIcon />
          </span>
        ) : (
          <span className={styles.Icon} aria-hidden="true">
            {children}
          </span>
        )}
      </Button>
    </span>
  );
}
