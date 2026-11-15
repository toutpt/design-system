import type { ReactNode } from "react";
import styles from "./banner.module.css";

export type BannerVariant = "info" | "success" | "warning" | "error";

export interface BannerProps {
  /** Status variant. Defaults to "info". */
  variant?: BannerVariant;
  /** Text label. Always rendered; color is never the only cue. */
  children: ReactNode;
  /**
   * Supporting icon. Defaults to the variant icon. Pass `null` to hide it.
   * Redundant with the visible text label, so it is aria-hidden.
   */
  icon?: ReactNode;
  /**
   * Live-region role. Defaults to "alert" for the error variant (urgent)
   * and "status" for every other variant (nonurgent).
   */
  role?: "status" | "alert";
  /** Renders a separately named dismiss button when provided. */
  onDismiss?: () => void;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M10 9v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="10" cy="6" r="1.2" fill="currentColor" />
    </svg>
  );
}

function SuccessIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
      <path
        d="M6.5 10.5l2.5 2.5 4.5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M10 3l8 14H2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M10 8v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="10" cy="15" r="1.2" fill="currentColor" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
      <path
        d="M7 7l6 6M13 7l-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DismissIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M5 5l10 10M15 5L5 15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const defaultIcons: Record<BannerVariant, ReactNode> = {
  info: <InfoIcon />,
  success: <SuccessIcon />,
  warning: <WarningIcon />,
  error: <ErrorIcon />,
};

export function Banner({
  variant = "info",
  children,
  icon,
  role,
  onDismiss,
}: BannerProps) {
  const resolvedRole = role ?? (variant === "error" ? "alert" : "status");
  const resolvedIcon = icon === undefined ? defaultIcons[variant] : icon;

  return (
    <div className={styles.Banner} data-variant={variant} role={resolvedRole}>
      {resolvedIcon ? <span className={styles.Icon}>{resolvedIcon}</span> : null}
      <span className={styles.Label}>{children}</span>
      {onDismiss ? (
        <button
          type="button"
          className={styles.Dismiss}
          aria-label="Dismiss"
          onClick={onDismiss}
        >
          <DismissIcon />
        </button>
      ) : null}
    </div>
  );
}
