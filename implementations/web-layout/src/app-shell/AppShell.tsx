import { useId, type CSSProperties, type ReactNode } from "react";
import { clx } from "@toutpt/lumen-css-modules";
import styles from "./app-shell.module.css";

export interface AppShellProps {
  /** Main page content. */
  children: ReactNode;
  /** Leading content of the header bar (app title, breadcrumbs, ...). */
  header?: ReactNode;
  /** Side panel content, docked inline-start. */
  sidePanel?: ReactNode;
  /** Property panel content, docked inline-end. */
  propertyPanel?: ReactNode;
  /** Playground panel content, docked under the main content. */
  playgroundPanel?: ReactNode;
  /** Footer content. */
  footer?: ReactNode;
  /**
   * Maximum inline size of the whole layout. The layout is always centered;
   * on big screens it never grows past this width. Defaults to the
   * `content-max` theme token. A number is treated as px.
   */
  maxWidth?: string | number;
  /** Accessible name of the side panel region. Defaults to "Side panel". */
  sidePanelLabel?: string;
  /** Accessible name of the property panel region. Defaults to "Property panel". */
  propertyPanelLabel?: string;
  /** Accessible name of the playground panel region. Defaults to "Playground". */
  playgroundPanelLabel?: string;
  className?: string;
}

/**
 * Global full-page app layout. Header bar, side panel, property panel,
 * playground panel (under the main content, between the side and property
 * panels), and footer are all optional and render whenever their content is
 * provided. The layout is always centered and capped by `maxWidth`. Below
 * the expanded breakpoint everything stacks in a single column.
 *
 * Styling composes the `@toutpt/lumen-css-modules` utilities; the local CSS
 * module only carries the grid areas and the few shell-specific rules.
 */
export function AppShell({
  children,
  header,
  sidePanel,
  propertyPanel,
  playgroundPanel,
  footer,
  maxWidth,
  sidePanelLabel = "Side panel",
  propertyPanelLabel = "Property panel",
  playgroundPanelLabel = "Playground",
  className,
}: AppShellProps) {
  const id = useId();
  const mainId = `app-shell-main-${id}`;

  const shellStyle: CSSProperties | undefined =
    maxWidth !== undefined
      ? { maxInlineSize: typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth }
      : undefined;

  return (
    <div
      className={clx(
        styles.AppShell,
        "w-full",
        "mx-auto",
        "bg-surface",
        "text-on-surface",
        "body-md",
        className,
      )}
      style={shellStyle}
    >
      <a
        className={clx(
          "absolute",
          "z-maximum",
          "py-sm",
          "px-md",
          "rounded-md",
          "bg-primary",
          "text-on-primary",
          "label-md",
          styles.SkipLink,
        )}
        href={`#${mainId}`}
      >
        Skip to main content
      </a>
      {header !== undefined ? (
        <header
          className={clx(
            styles.Header,
            "flex",
            "items-center",
            "gap-md",
            "py-sm",
            "px-md",
            "bg-surface-container",
          )}
        >
          <div className={clx("flex", "flex-auto", "min-w-0", "items-center")}>{header}</div>
        </header>
      ) : null}
      {sidePanel !== undefined ? (
        <aside
          className={clx(styles.SidePanel, "overflow-auto", "p-md", "bg-surface-container")}
          aria-label={sidePanelLabel}
        >
          {sidePanel}
        </aside>
      ) : null}
      <main
        id={mainId}
        className={clx(styles.Main, "min-w-0", "min-h-0", "overflow-auto", "p-lg")}
      >
        {children}
      </main>
      {propertyPanel !== undefined ? (
        <aside
          className={clx(styles.PropertyPanel, "overflow-auto", "p-md", "bg-surface-container")}
          aria-label={propertyPanelLabel}
        >
          {propertyPanel}
        </aside>
      ) : null}
      {playgroundPanel !== undefined ? (
        <section
          className={clx(
            styles.PlaygroundPanel,
            "overflow-auto",
            "py-md",
            "px-lg",
            "bg-surface-container",
          )}
          aria-label={playgroundPanelLabel}
        >
          {playgroundPanel}
        </section>
      ) : null}
      {footer !== undefined ? (
        <footer
          className={clx(
            styles.Footer,
            "py-sm",
            "px-lg",
            "bg-surface-container",
            "text-on-surface-variant",
            "body-sm",
          )}
        >
          {footer}
        </footer>
      ) : null}
    </div>
  );
}
