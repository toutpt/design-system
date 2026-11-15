import type { ReactNode } from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { toSideAlign, type Placement } from "../placement";
import styles from "./tooltip.module.css";

export interface TooltipProps {
  /** Tooltip text shown while the trigger is hovered or focused. */
  content: ReactNode;
  /** The wrapped trigger element. */
  children: ReactNode;
  /** Preferred placement relative to the trigger. Defaults to "top". */
  placement?: Placement;
}

export function Tooltip({ content, children, placement = "top" }: TooltipProps) {
  const { side, align } = toSideAlign(placement);

  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger
        render={<span />}
        className={styles.Wrapper}
        delay={200}
        closeDelay={100}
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
