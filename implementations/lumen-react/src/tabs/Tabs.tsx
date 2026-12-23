import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import styles from "./tabs.module.css";

interface TabsContextValue {
  /** Shared id prefix so each tab is linked to its panel (aria-controls / aria-labelledby). */
  baseId: string;
  /** Currently selected tab value. */
  value: string;
  /** Select a tab value (automatic activation: selection follows focus). */
  select: (value: string) => void;
  /** Registers a tab value so an uncontrolled Tabs can auto-select the first tab. */
  registerTab: (value: string) => () => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext(component: string): TabsContextValue {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error(`${component} must be rendered inside a <Tabs> root.`);
  }
  return context;
}

export interface TabsProps {
  /** Controlled selected tab value. */
  value?: string;
  /**
   * Uncontrolled initial selected tab value. When omitted (and no controlled
   * value is given), the first tab is selected automatically.
   */
  defaultValue?: string;
  /** Called with the newly selected tab value on every change. */
  onValueChange?: (value: string) => void;
  /** TabList and TabPanel elements. */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

export interface TabListProps {
  /** Accessible name for the tablist landmark (aria-label). */
  label: string;
  /** Tab elements. */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

export interface TabProps {
  /** Value identifying this tab; links it to the TabPanel with the same value. */
  value: string;
  /** Disabled tabs cannot be selected and are skipped by arrow-key navigation. */
  disabled?: boolean;
  /** Visible tab label; also the accessible name of the tab. */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

export interface TabPanelProps {
  /** Value of the Tab that controls this panel. */
  value: string;
  /** Panel content. Only the panel whose value is selected is shown. */
  children: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * Root of a tabs widget: owns the selected tab value (controlled via `value`
 * or uncontrolled via `defaultValue`) and provides it to TabList, Tab, and
 * TabPanel through context. Renders a plain wrapper div; styling lives in
 * tabs.module.css.
 */
export function Tabs({ value, defaultValue, onValueChange, children }: TabsProps) {
  const baseId = useId();
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? "");
  const selected = value !== undefined ? value : uncontrolledValue;
  const tabValuesRef = useRef<Set<string>>(new Set());

  const select = useCallback(
    (next: string) => {
      if (value === undefined) {
        setUncontrolledValue(next);
      }
      onValueChange?.(next);
    },
    [value, onValueChange],
  );

  const registerTab = useCallback((tabValue: string) => {
    tabValuesRef.current.add(tabValue);
    return () => {
      tabValuesRef.current.delete(tabValue);
    };
  }, []);

  // Uncontrolled with no defaultValue: select the first registered tab once
  // the Tab children have mounted (child effects run before this one).
  useEffect(() => {
    if (value === undefined && defaultValue === undefined && selected === "") {
      const first = tabValuesRef.current.values().next();
      if (!first.done) {
        setUncontrolledValue(first.value);
      }
    }
  }, [value, defaultValue, selected]);

  return (
    <TabsContext.Provider value={{ baseId, value: selected, select, registerTab }}>
      <div className={styles.Tabs}>{children}</div>
    </TabsContext.Provider>
  );
}

/**
 * The tablist landmark: a `role="tablist"` container for Tab elements.
 * Implements the ARIA tabs keyboard pattern — ArrowLeft/ArrowRight (ArrowUp/
 * ArrowDown also move), Home/End jump to the first/last tab, all with wrap;
 * disabled tabs are skipped; Tab leaves the tablist. Activation is automatic:
 * moving focus also selects the tab. ArrowLeft/ArrowRight swap direction in
 * RTL.
 */
export function TabList({ label, children }: TabListProps) {
  const listRef = useRef<HTMLDivElement | null>(null);

  const focusAndSelect = (tab: HTMLButtonElement) => {
    tab.focus();
    // Programmatic click runs the Tab onClick, which selects the tab
    // (automatic activation).
    tab.click();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const list = listRef.current;
    if (!list) return;
    const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('button[role="tab"]')).filter(
      (tab) => !tab.disabled,
    );
    if (tabs.length === 0) return;

    const rtl = window.getComputedStyle(list).direction === "rtl";
    const currentIndex = tabs.indexOf(document.activeElement as HTMLButtonElement);

    let delta = 0;
    if (
      event.key === "ArrowDown" ||
      (event.key === "ArrowRight" && !rtl) ||
      (event.key === "ArrowLeft" && rtl)
    ) {
      delta = 1;
    } else if (
      event.key === "ArrowUp" ||
      (event.key === "ArrowLeft" && !rtl) ||
      (event.key === "ArrowRight" && rtl)
    ) {
      delta = -1;
    } else if (event.key === "Home") {
      event.preventDefault();
      focusAndSelect(tabs[0]);
      return;
    } else if (event.key === "End") {
      event.preventDefault();
      focusAndSelect(tabs[tabs.length - 1]);
      return;
    } else {
      return;
    }

    event.preventDefault();
    const base = currentIndex === -1 ? (delta === 1 ? -1 : 0) : currentIndex;
    focusAndSelect(tabs[(base + delta + tabs.length) % tabs.length]);
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      className={styles.TabList}
      onKeyDown={onKeyDown}
    >
      {children}
    </div>
  );
}

/**
 * A single tab: a `role="tab"` button with `aria-selected`, `aria-controls`
 * pointing at its panel, and roving tabindex (only the selected tab is in the
 * tab order). The selected tab gets a visible primary indicator bar in
 * addition to stronger text styling — color is never the only cue.
 */
export function Tab({ value, disabled, children }: TabProps) {
  const { baseId, value: selectedValue, select, registerTab } = useTabsContext("Tab");
  const selected = selectedValue === value;

  useEffect(() => registerTab(value), [registerTab, value]);

  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      className={selected ? `${styles.Tab} ${styles.Selected}` : styles.Tab}
      aria-selected={selected}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      onClick={() => select(value)}
    >
      {children}
    </button>
  );
}

/**
 * The panel associated with a Tab: a `role="tabpanel"` region labelled by its
 * tab. Only the selected panel is visible (`hidden` on the others); panels
 * stay mounted so their content state survives tab switches.
 */
export function TabPanel({ value, children }: TabPanelProps) {
  const { baseId, value: selectedValue } = useTabsContext("TabPanel");
  const selected = selectedValue === value;

  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      hidden={!selected}
      tabIndex={0}
      className={styles.Panel}
    >
      {children}
    </div>
  );
}
