import styles from "./avatar.module.css";

export interface AvatarProps {
  /**
   * Image URL of the person. When provided, an `<img>` is rendered inside the
   * circular container; otherwise initials derived from `name` are shown.
   */
  src?: string;
  /**
   * Text alternative for the image. Provide it whenever `src` is set; it
   * becomes the accessible name of the avatar. When omitted or empty, the
   * person's `name` is used as the accessible name instead.
   */
  alt?: string;
  /**
   * The person's full name. Used to derive 1–2 uppercase initials when no
   * image is rendered, and as the fallback accessible name.
   */
  name: string;
  /**
   * Visual size of the circle. Maps to spacing tokens: `sm` = `space.lg`
   * (24px), `md` = `space.xl` (32px, default), `lg` = `space.2xl` (48px).
   */
  size?: "sm" | "md" | "lg";
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/** Derive 1–2 uppercase initials from a full name (first letters of the first
 * and last word). A single-word name yields a single initial. */
function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const first = words[0].charAt(0);
  const last = words.length > 1 ? words[words.length - 1].charAt(0) : "";
  return (first + last).toUpperCase();
}

/**
 * An avatar shows a person's identity as a circle: the person's image when
 * `src` is provided, otherwise 1–2 initials derived from `name`. It is purely
 * presentational and not interactive: a `<span role="img">` whose accessible
 * name is the image `alt` (falling back to `name`) when an image is shown, or
 * the person's `name` when initials are shown. The circle uses
 * `rounded.full`, `secondary`/`on-secondary`, and token-based sizes
 * (`space.lg`/`space.xl`/`space.2xl` for sm/md/lg).
 */
export function Avatar({ src, alt, name, size = "md" }: AvatarProps) {
  const accessibleName = src ? (alt && alt.trim() !== "" ? alt : name) : name;

  return (
    <span
      className={styles.Avatar}
      data-size={size}
      role="img"
      aria-label={accessibleName}
    >
      {src ? (
        <img className={styles.Image} src={src} alt="" aria-hidden="true" />
      ) : (
        <span className={styles.Initials} aria-hidden="true">
          {getInitials(name)}
        </span>
      )}
    </span>
  );
}
