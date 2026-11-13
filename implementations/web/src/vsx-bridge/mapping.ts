/**
 * Mapping from VS Code / Open VSX workbench color keys to Lumen semantic
 * color tokens (the `--lumen-color-*` custom properties defined by
 * `@toutpt/lumen-web-themes`).
 *
 * Only keys that have a Lumen counterpart are listed. Every other VSX key
 * (syntax highlighting, editor-specific chrome, per-widget states such as
 * pressed/disabled that VSX does not model) is ignored by the bridge.
 */
export const VSX_TO_LUMEN_COLOR: Record<string, string> = {
  // Page-level chrome -> surface.
  "editor.background": "--lumen-color-surface",
  "sideBar.background": "--lumen-color-surface",
  "activityBar.background": "--lumen-color-surface",
  "panel.background": "--lumen-color-surface",
  "titleBar.activeBackground": "--lumen-color-surface",
  "statusBar.background": "--lumen-color-surface",
  "editorGroupHeader.tabsBackground": "--lumen-color-surface",
  "tab.inactiveBackground": "--lumen-color-surface",
  "list.hoverBackground": "--lumen-color-surface",
  "tab.hoverBackground": "--lumen-color-surface",
  "statusBarItem.hoverBackground": "--lumen-color-surface",
  "button.secondaryBackground": "--lumen-color-surface",
  "button.secondaryHoverBackground": "--lumen-color-surface",

  // Foreground on surface.
  "editor.foreground": "--lumen-color-on-surface",
  foreground: "--lumen-color-on-surface",
  "sideBar.foreground": "--lumen-color-on-surface",
  "input.foreground": "--lumen-color-on-surface",
  "dropdown.foreground": "--lumen-color-on-surface",
  "menu.foreground": "--lumen-color-on-surface",
  "notifications.foreground": "--lumen-color-on-surface",
  "quickInput.foreground": "--lumen-color-on-surface",
  "statusBar.foreground": "--lumen-color-on-surface",
  "tab.activeForeground": "--lumen-color-on-surface",

  // Secondary / metadata text.
  descriptionForeground: "--lumen-color-on-surface-variant",
  "input.placeholderForeground": "--lumen-color-on-surface-variant",
  "editorLineNumber.foreground": "--lumen-color-on-surface-variant",
  "pickerGroup.foreground": "--lumen-color-on-surface-variant",
  "tab.inactiveForeground": "--lumen-color-on-surface-variant",
  "activityBar.inactiveForeground": "--lumen-color-on-surface-variant",

  // Contained widgets -> surface-container.
  "editorWidget.background": "--lumen-color-surface-container",
  "dropdown.background": "--lumen-color-surface-container",
  "dropdown.listBackground": "--lumen-color-surface-container",
  "input.background": "--lumen-color-surface-container",
  "menu.background": "--lumen-color-surface-container",
  "notifications.background": "--lumen-color-surface-container",
  "quickInput.background": "--lumen-color-surface-container",
  "checkbox.background": "--lumen-color-surface-container",
  "tab.activeBackground": "--lumen-color-surface-container",
  "editorSuggestWidget.background": "--lumen-color-surface-container",

  // Primary actions: VSX `button` maps to Lumen's primary button.
  "button.background": "--lumen-color-primary",
  "button.foreground": "--lumen-color-on-primary",
  "button.hoverBackground": "--lumen-color-primary-hover",
  "button.secondaryForeground": "--lumen-color-primary",
  "progressBar.background": "--lumen-color-primary",
  "activityBarBadge.background": "--lumen-color-primary",
  "activityBarBadge.foreground": "--lumen-color-on-primary",
  "menu.selectionBackground": "--lumen-color-primary",
  "menu.selectionForeground": "--lumen-color-on-primary",
  "list.activeSelectionBackground": "--lumen-color-primary",
  "list.activeSelectionForeground": "--lumen-color-on-primary",
  "inputOption.activeBackground": "--lumen-color-primary",
  "tab.activeBorderTop": "--lumen-color-primary",
  "tab.selectedBorderTop": "--lumen-color-primary",
  "textLink.foreground": "--lumen-color-primary",
  "textLink.activeForeground": "--lumen-color-primary",

  // Focus ring.
  focusBorder: "--lumen-color-focus-ring",
  "statusBar.focusBorder": "--lumen-color-focus-ring",

  // Status colors.
  errorForeground: "--lumen-color-error",
  "statusBarItem.errorBackground": "--lumen-color-error",
  "editorGutter.deletedBackground": "--lumen-color-error",
  "editor.findMatchBackground": "--lumen-color-warning",
  "editorGutter.addedBackground": "--lumen-color-success",
  "ports.iconRunningProcessForeground": "--lumen-color-success",
  "badge.background": "--lumen-color-secondary",
  "badge.foreground": "--lumen-color-on-secondary",
  "statusBarItem.remoteBackground": "--lumen-color-secondary",
  "statusBarItem.remoteForeground": "--lumen-color-on-secondary",

  // Hairlines / borders.
  "input.border": "--lumen-color-outline",
  "dropdown.border": "--lumen-color-outline",
  "checkbox.border": "--lumen-color-outline",
  "widget.border": "--lumen-color-outline",
  "sideBar.border": "--lumen-color-outline",
  "panel.border": "--lumen-color-outline",
  "editorGroup.border": "--lumen-color-outline",
  "tab.border": "--lumen-color-outline",
  "notifications.border": "--lumen-color-outline",
  "menu.border": "--lumen-color-outline",
  "inputOption.activeBorder": "--lumen-color-outline-strong",
};
