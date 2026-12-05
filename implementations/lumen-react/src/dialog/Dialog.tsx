import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { Dialog as NativeDialog } from "../defaults/dialog";
import styles from "./dialog.module.css";

interface DialogContextValue {
  titleId: string;
  descriptionId: string;
  registerDescription: () => void;
  unregisterDescription: () => void;
  requestClose: () => void;
  dismissible: boolean;
}

const DialogContext = createContext<DialogContextValue | null>(null);

function useDialogContext(component: string): DialogContextValue {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error(`${component} must be rendered inside a <Dialog>.`);
  }
  return context;
}

export interface DialogProps {
  /**
   * Controlled open state. When provided, the parent owns the state and must
   * update it from `onOpenChange`. Leave undefined for uncontrolled usage.
   */
  open?: boolean;
  /** Initial open state when uncontrolled. Defaults to false. */
  defaultOpen?: boolean;
  /**
   * Called with the next open state on every open/close transition: the
   * dismiss control, Escape (when dismissible), and native closes such as a
   * `<form method="dialog">` submit inside the dialog.
   */
  onOpenChange?: (open: boolean) => void;
  /**
   * When false the dialog is not dismissible: Escape and the built-in
   * dismiss control are suppressed, so an important confirmation can only
   * be resolved through its explicit actions. Defaults to true.
   */
  dismissible?: boolean;
  /**
   * Width preset, applied from the `container.modal-*` tokens: `"sm"`
   * (`container.modal-sm`, confirmations and small forms), `"md"`
   * (`container.modal-md`, default), or `"lg"` (`container.modal-lg`, wide
   * content such as tables). The dialog is never wider than its token and
   * shrinks to the viewport minus the page margin on narrow screens.
   * Defaults to `"md"`.
   */
  size?: "sm" | "md" | "lg";
  /**
   * Dialog content, composed from the slots: `DialogTitle` (visible heading,
   * associated via `aria-labelledby`), `DialogDescription` (associated via
   * `aria-describedby` when present), `DialogContent`, and `DialogActions`.
   */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

export interface DialogTitleProps {
  /**
   * Visible heading text. Rendered as an `<h2>` whose id is wired to the
   * dialog's `aria-labelledby`, giving the dialog its accessible name.
   */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

export interface DialogDescriptionProps {
  /**
   * Concise descriptive text. Rendered as a `<p>` whose id is wired to the
   * dialog's `aria-describedby` while mounted.
   */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

export interface DialogContentProps {
  /** Body region of the dialog; scrolls when the dialog reaches its max height. */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

export interface DialogActionsProps {
  /**
   * Action buttons. Offer one primary action per dialog and place it LAST in
   * reading order (right in LTR); the row is end-aligned so reading order and
   * visual order agree.
   */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

export interface DialogCloseProps {
  /** Accessible name of the dismiss control. Defaults to "Close dialog". */
  "aria-label"?: string;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M5 5l10 10M15 5L5 15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Dialogs interrupt the current task to request a decision or present
 * focused content.
 *
 * Renders a native `<dialog>` (composed from the non-customizable
 * `defaults/dialog` wrapper) opened modally with `showModal()`: the platform
 * moves focus into the dialog, traps Tab navigation inside it, returns focus
 * to the invoking control on close, and closes on Escape. The scrim backdrop
 * uses `scrim` and the surface uses `surface-container`/`on-surface` with
 * `rounded.lg`, `body-md`, and `spacing.lg` padding. The visible
 * `DialogTitle` heading is associated via `aria-labelledby`, and
 * `DialogDescription` via `aria-describedby` when present. An explicit, named
 * dismiss control is provided unless `dismissible` is false; the backdrop
 * itself never dismisses, so important confirmations are not closed by an
 * accidental outside click. Width comes from the `size` prop mapped to the
 * `container.modal-*` tokens and is capped at the viewport minus the page
 * margin, so dialogs stay responsive on narrow screens. Do not nest dialogs.
 */
export function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  dismissible = true,
  size = "md",
  children,
}: DialogProps) {
  const reactId = useId();
  const titleId = `dialog-title-${reactId}`;
  const descriptionId = `dialog-description-${reactId}`;
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [descriptionCount, setDescriptionCount] = useState(0);
  const isOpen = open !== undefined ? open : uncontrolledOpen;
  // Tracks the last open state already reported, so the native `close` event
  // fired by our own effect-driven close() does not notify twice.
  const lastNotified = useRef(isOpen);

  useEffect(() => {
    lastNotified.current = isOpen;
  }, [isOpen]);

  const notify = useCallback(
    (next: boolean) => {
      if (lastNotified.current === next) return;
      lastNotified.current = next;
      if (open === undefined) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [open, onOpenChange]
  );

  const requestClose = useCallback(() => {
    if (dismissible) notify(false);
  }, [dismissible, notify]);

  // Drive the native element from the open state: showModal() on open,
  // close() on close. The platform then owns focus trapping and focus return.
  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (isOpen && !el.open) el.showModal();
    if (!isOpen && el.open) el.close();
  }, [isOpen]);

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    // Escape: prevent the native close and route through state so controlled
    // consumers stay in sync. Not-dismissible dialogs swallow Escape.
    event.preventDefault();
    requestClose();
  };

  const handleClose = () => {
    // Covers native closes (e.g. <form method="dialog">) and the close event
    // of our own effect-driven close(); notify() dedupes both paths.
    notify(false);
  };

  const registerDescription = useCallback(() => {
    setDescriptionCount((count) => count + 1);
  }, []);

  const unregisterDescription = useCallback(() => {
    setDescriptionCount((count) => Math.max(0, count - 1));
  }, []);

  const context = useMemo<DialogContextValue>(
    () => ({
      titleId,
      descriptionId,
      registerDescription,
      unregisterDescription,
      requestClose,
      dismissible,
    }),
    [
      titleId,
      descriptionId,
      registerDescription,
      unregisterDescription,
      requestClose,
      dismissible,
    ]
  );

  return (
    <DialogContext.Provider value={context}>
      {/* React 19 passes `ref` as a regular prop; the defaults wrapper forwards
          its props to the native <dialog>, so the ref reaches the element via
          the spread even though the wrapper's prop type omits it. */}
      <NativeDialog
        {...{
          ref: dialogRef,
          "data-lumen-dialog": "",
          "data-lumen-dialog-size": size,
          "aria-labelledby": titleId,
          "aria-describedby": descriptionCount > 0 ? descriptionId : undefined,
          onCancel: handleCancel,
          onClose: handleClose,
        }}
      >
        {dismissible ? <DialogClose /> : null}
        {children}
      </NativeDialog>
    </DialogContext.Provider>
  );
}

/**
 * The dialog's visible heading. Renders an `<h2>` whose id is wired to the
 * dialog's `aria-labelledby`; place it inside `<Dialog>` so the dialog gets
 * its accessible name from this heading.
 */
export function DialogTitle({ children }: DialogTitleProps) {
  const { titleId } = useDialogContext("DialogTitle");
  return (
    <h2 id={titleId} className={styles.Title}>
      {children}
    </h2>
  );
}

/**
 * Concise descriptive text for the dialog. Renders a `<p>` whose id is wired
 * to the dialog's `aria-describedby` while mounted.
 */
export function DialogDescription({ children }: DialogDescriptionProps) {
  const { descriptionId, registerDescription, unregisterDescription } =
    useDialogContext("DialogDescription");
  useEffect(() => {
    registerDescription();
    return unregisterDescription;
  }, [registerDescription, unregisterDescription]);
  return (
    <p id={descriptionId} className={styles.Description}>
      {children}
    </p>
  );
}

/**
 * The scrollable body region of the dialog, between the heading and the
 * actions.
 */
export function DialogContent({ children }: DialogContentProps) {
  return <div className={styles.Content}>{children}</div>;
}

/**
 * The dialog's action row. End-aligned in LTR; place the single primary
 * action last in reading order so it appears at the inline end.
 */
export function DialogActions({ children }: DialogActionsProps) {
  return <div className={styles.Actions}>{children}</div>;
}

/**
 * An explicit, named dismiss control. The `Dialog` renders one automatically
 * when dismissible; use this slot to place an additional one (e.g. a "Cancel"
 * action styled as a close button). Disabled when the dialog is not
 * dismissible.
 */
export function DialogClose({
  "aria-label": ariaLabel = "Close dialog",
}: DialogCloseProps) {
  const { requestClose, dismissible } = useDialogContext("DialogClose");
  return (
    <button
      type="button"
      className={styles.Close}
      aria-label={ariaLabel}
      disabled={!dismissible}
      onClick={requestClose}
    >
      <CloseIcon />
    </button>
  );
}
