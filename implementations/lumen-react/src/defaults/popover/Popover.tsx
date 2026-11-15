import type { ReactNode } from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { toSideAlign, type Placement } from "../placement";
import styles from "./popover.module.css";

export interface PopoverProps {
  /** Element that opens the popover. Wrapped in an inline-flex reference element. */
  trigger: ReactNode;
  /** Popover content, rendered in a portal while open. */
  children: ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean;
  /** Called with the new open state. */
  onOpenChange?: (open: boolean) => void;
  /** Placement of the popover relative to the trigger. Defaults to "bottom-start". */
  placement?: Placement;
}

export function Popover({
  trigger,
  children,
  open,
  defaultOpen,
  onOpenChange,
  placement = "bottom-start",
}: PopoverProps) {
  const { side, align } = toSideAlign(placement);

  return (
    <BasePopover.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <BasePopover.Trigger render={<span />} nativeButton={false} className={styles.Trigger}>
        {trigger}
      </BasePopover.Trigger>
      <BasePopover.Portal>
        <BasePopover.Positioner
          side={side}
          align={align}
          sideOffset={8}
          collisionPadding={8}
        >
          <BasePopover.Popup className={styles.Popover}>{children}</BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
