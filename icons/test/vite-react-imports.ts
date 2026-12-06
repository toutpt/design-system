import addIconUrl from "@toutpt/lumen-icons/add.svg";
import addIconUrlQuery from "@toutpt/lumen-icons/add.svg?url";
import AddIcon from "@toutpt/lumen-icons/add.svg?react";
// The `exports` wiring is pattern-based ("./*.svg"), not per-icon; one icon
// per import shape is representative. The dashed name pins that the pattern
// also matches non-trivial icon names.
import arrowLeftIconUrl from "@toutpt/lumen-icons/arrow-left.svg";
import type { FC, SVGProps } from "react";

// Regression: all three Vite + React import forms of @toutpt/lumen-icons
// must typecheck in a consumer project. The package self-references its own
// name, so these imports exercise the `exports` types wiring of package.json.
const plainUrl: string = addIconUrl;
const queryUrl: string = addIconUrlQuery;
const IconComponent: FC<SVGProps<SVGSVGElement>> = AddIcon;
const arrowLeftUrl: string = arrowLeftIconUrl;

export { plainUrl, queryUrl, IconComponent, arrowLeftUrl };
