import type { SVGProps } from "react";

/**
 * Props accepted by every generated lumen icon component.
 *
 * Icons are not customizable (see skills/lumen/lumen/conventions.md): passing
 * `className` or `style` is rejected at the TypeScript level. Any other
 * `SVGProps<SVGSVGElement>` (e.g. `aria-hidden`) is forwarded to the rendered
 * `<svg>`.
 */
export type IconProps = Omit<SVGProps<SVGSVGElement>, "className" | "style"> & {
  className?: never;
  style?: never;
};
