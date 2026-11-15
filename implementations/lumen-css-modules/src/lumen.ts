import BackgroundStyle from "./background";
import BorderStyle from "./border";
import DisplayStyle from "./display";
import FlexStyle from "./flex";
import FontStyle from "./font";
import GridStyle from "./grid";
import LayerStyle from "./layer";
import LayoutStyle from "./layout";
import MarginStyle from "./margin";
import OverflowStyle from "./overflow";
import PaddingStyle from "./padding";
import PatternsStyle from "./patterns";
import PositionStyle from "./position";
import RadiusStyle from "./radius";
import SizingStyle from "./sizing";
import TextStyle from "./text";

/**
 * Every utility class map in one object, so a page can be styled with a
 * single import:
 *
 *   import { lumen } from "@toutpt/lumen-css-modules";
 *   <div className={lumen["flex"] + " " + lumen["p-md"]}>…</div>
 *
 * Class names are unique across modules, so spreading is collision-free.
 */
export const lumen = {
  ...BackgroundStyle,
  ...BorderStyle,
  ...DisplayStyle,
  ...FlexStyle,
  ...FontStyle,
  ...GridStyle,
  ...LayerStyle,
  ...LayoutStyle,
  ...MarginStyle,
  ...OverflowStyle,
  ...PaddingStyle,
  ...PatternsStyle,
  ...PositionStyle,
  ...RadiusStyle,
  ...SizingStyle,
  ...TextStyle,
};
