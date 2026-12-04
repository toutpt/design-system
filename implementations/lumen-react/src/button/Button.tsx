import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Button as NativeButton } from "../defaults/button";
import styles from "./button.module.css";

/** Visual variant of a button. */
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "quiet"
  /**
   * @deprecated Use "quiet" instead. "tertiary" is automatically rendered as
   * "quiet" and will be removed in a future major release.
   */
  | "tertiary"
  | "primary-destructive"
  | "secondary-destructive";

export interface ButtonProps
  extends Omit<ComponentPropsWithoutRef<"button">, "className" | "style"> {
  /**
   * Visual variant. Defaults to "secondary". Secondary uses the container
   * surface with a strong outline. Primary is the single highest-priority
   * action in a region and is never recolored to indicate a destructive
   * action; quiet has no border and uses the default body background with
   * the default body text color. Primary-destructive is a filled
   * error-colored action for irreversible deletions used as the main action of
   * a region; secondary-destructive is the outlined/textual destructive
   * alternative for a deletion that is one possible action among others.
   */
  variant?: ButtonVariant;
  /**
   * Optional leading icon rendered in a 20px slot. It is decorative
   * (aria-hidden) because the visible label already conveys the action.
   * Icon-only actions use an icon button, not a labeled button.
   */
  icon?: ReactNode;
  /**
   * Loading state: replaces the visible label with a progress indicator
   * while retaining the accessible name and the full target size. A loading
   * button cannot be activated.
   */
  loading?: boolean;
  /** Visible label text, rendered in label-lg. Must be nonempty. */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

function SpinnerIcon() {
  return (
    <svg viewBox="0 0 20 20" focusable="false">
      <circle
        cx="10"
        cy="10"
        r="8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="75 25"
      />
    </svg>
  );
}

/**
 * Buttons trigger an action in the current context. Use a link for navigation
 * and never nest interactive elements inside a button.
 *
 * Renders a native `<button>` (via the non-customizable `defaults/button`
 * wrapper) with a nonempty visible label in label-lg. Height follows
 * `spacing.target` (48px coarse / 32px fine pointers on web), shape is
 * `rounded.md`. Space and Enter activate natively; pointer down shows the
 * pressed state and keyboard navigation keeps a visible 2px focus ring.
 * Disabled and loading buttons use the disabled tokens and cannot activate.
 */
export function Button({
  variant = "secondary",
  icon,
  loading = false,
  disabled,
  children,
  ...rest
}: ButtonProps) {
  // Deprecated "tertiary" is auto-migrated to "quiet".
  const resolvedVariant = variant === "tertiary" ? "quiet" : variant;
  return (
    <NativeButton
      data-variant={resolvedVariant}
      data-loading={loading || undefined}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span className={styles.Spinner} aria-hidden="true">
          <SpinnerIcon />
        </span>
      ) : icon ? (
        <span className={styles.Icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className={loading ? styles.VisuallyHidden : styles.Label}>
        {children}
      </span>
    </NativeButton>
  );
}
