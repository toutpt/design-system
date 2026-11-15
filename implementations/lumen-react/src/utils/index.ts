import font from "./font.module.css";
import text from "./text.module.css";

/**
 * The utility class names used by this package, mapped to their scoped
 * CSS-module classes. Inlined from the former `@toutpt/lumen-css-modules`
 * workspace dependency so the package is self-contained.
 */
export const lumen = {
  "body-sm": font["body-sm"],
  "label-md": font["label-md"],
  caption: font["caption"],
  truncate: text["truncate"],
} as const;

export type LumenClasses = typeof lumen;
export type AllClasses = keyof LumenClasses;

type LiteralUnion<T extends string> = T | (string & { _?: never });

export type ClassNameArg =
  | LiteralUnion<AllClasses>
  | Record<AllClasses | string, boolean>
  | ClassNameArg[]
  | null
  | undefined
  | false;

/**
 * Join utility class names for a `className`. Known utility
 * names are mapped to their scoped CSS-module class; any other string
 * passes through untouched. Object keys are kept when their value is
 * truthy, arrays are flattened, falsy values are dropped:
 *
 *   import { clx } from "../utils";
 *   clx(styles.Row, isActive && styles.Active, "body-sm", className)
 */
export function clx(...args: ClassNameArg[]): string {
  const classes: string[] = [];
  for (const arg of args) {
    if (!arg) continue;
    if (typeof arg === "string") {
      classes.push(arg in lumen ? lumen[arg as AllClasses] : arg);
    } else if (Array.isArray(arg)) {
      const inner = clx(...arg);
      if (inner) classes.push(inner);
    } else {
      for (const key of Object.keys(arg)) {
        if (arg[key]) classes.push(key in lumen ? lumen[key as AllClasses] : key);
      }
    }
  }
  return classes.join(" ");
}
