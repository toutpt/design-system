import type { ReactNode } from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { toSideAlign, type Placement } from "../defaults/placement";
import styles from "./tooltip.module.css";

export interface TooltipProps {
  /**
   * Tooltip content shown while the trigger is hovered or focused.
   * Must be brief, supplementary text: never interactive content, an error,
   * a required instruction, or information available only on hover.
   */
  content: ReactNode;
  /** The trigger element the tooltip describes. */
  children: ReactNode;
  /** Preferred placement relative to the trigger. Defaults to "top". */
  placement?: Placement;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * Brief, supplementary information for a control, shown on hover and
 * keyboard focus of its trigger and dismissed with Escape. Built on the
 * Base UI tooltip primitives: the popup gets `role="tooltip"` and is
 * associated to the trigger via `aria-describedby`, and it never contains
 * interactive content. Styled with inverse-surface/inverse-on-surface,
 * `caption` type, `rounded.sm`, and an overlay elevation. The popup stays
 * available long enough to read (about 1.5s after pointer exit).
 */
export function Tooltip({ content, children, placement = "top" }: TooltipProps) {
  const { side, align } = toSideAlign(placement);

  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger
        render={<span />}
        className={styles.Wrapper}
        delay={200}
        closeDelay={1500}
      >
        {children}
      </BaseTooltip.Trigger>
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner
          side={side}
          align={align}
          sideOffset={6}
          collisionPadding={8}
        >
          <BaseTooltip.Popup className={styles.Tooltip}>{content}</BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
