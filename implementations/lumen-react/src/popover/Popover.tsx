import type { ReactNode } from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { toSideAlign, type Placement } from "../defaults/placement";
import { clx } from "../utils";
import styles from "./popover.module.css";

export interface PopoverProps {
  /**
   * Popover body content. Unlike a tooltip, a popover CAN contain
   * interactive content such as buttons, links, or form fields.
   */
  content: ReactNode;
  /** The trigger element that toggles the popover. */
  children: ReactNode;
  /** Preferred placement relative to the trigger. Defaults to "bottom". */
  placement?: Placement;
  /**
   * Removes the default padding and border so the popover body is a bare
   * surface, useful when composing custom content (e.g. a menu list).
   * The background, radius, shadow, and z-index are kept. Defaults to false.
   */
  noPadding?: boolean;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * A trigger-anchored floating panel that can contain interactive content
 * (unlike Tooltip). Built on the Base UI popover primitives. Dismissible
 * with Escape and outside click (handled by Base UI). Styled with
 * surface-container/on-surface, `rounded.md`, `spacing.md` padding, a 1px
 * outline-strong border, and the `shadow.overlay` elevation token. Rendered
 * above tooltips (z-index = elevation.overlay).
 */
export function Popover({
  content,
  children,
  placement = "bottom",
  noPadding = false,
}: PopoverProps) {
  const { side, align } = toSideAlign(placement);

  return (
    <BasePopover.Root>
      <BasePopover.Trigger render={<span />} className={styles.Wrapper}>
        {children}
      </BasePopover.Trigger>
      <BasePopover.Portal>
        <BasePopover.Positioner
          side={side}
          align={align}
          sideOffset={6}
          collisionPadding={8}
        >
          <BasePopover.Popup
            className={clx(styles.Popover, noPadding && styles.NoPadding)}
          >
            {content}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
