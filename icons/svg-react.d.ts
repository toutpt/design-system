// Type declaration for `@toutpt/lumen-icons/<name>.svg?react`.
//
// Mapped by the `"./*.svg?react"` pattern in package.json `exports` (types
// condition). With vite-plugin-svgr, the `?react` suffix makes Vite return
// the SVG as a React function component. The react types are imported here so
// consumers that have React installed resolve them from their own node_modules.
import type { FC, SVGProps } from "react";

declare const SvgIcon: FC<SVGProps<SVGSVGElement>>;
export default SvgIcon;
