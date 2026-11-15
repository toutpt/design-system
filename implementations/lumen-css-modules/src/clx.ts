import { lumen } from "./lumen";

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
 *   import { clx } from "@toutpt/lumen-css-modules";
 *   clx("flex", "p-md", isActive && "bg-primary", { "gap-sm": padded })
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
