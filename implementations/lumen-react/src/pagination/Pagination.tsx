import styles from "./pagination.module.css";

export interface PaginationProps {
  /** Current page, 1-based. Clamped into [1, totalPages]. */
  currentPage: number;
  /** Total number of pages, 1-based. Values below 1 are treated as 1. */
  totalPages: number;
  /** Called with the 1-based page when a page control is activated. */
  onPageChange?: (page: number) => void;
  /** Disables the whole navigation; no control can activate. */
  disabled?: boolean;
  /** Number of sibling pages shown on each side of the current page. Defaults to 1. */
  siblingCount?: number;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

type PageItem = number | "ellipsis";

function getPageItems(
  current: number,
  total: number,
  siblingCount: number,
): PageItem[] {
  const siblings = Math.max(0, Math.floor(siblingCount));
  const pages = new Set<number>([1, total]);
  for (let page = current - siblings; page <= current + siblings; page++) {
    if (page >= 1 && page <= total) {
      pages.add(page);
    }
  }
  const sorted = [...pages].sort((a, b) => a - b);

  const items: PageItem[] = [];
  let previous = 0;
  for (const page of sorted) {
    if (previous !== 0 && page - previous > 1) {
      items.push("ellipsis");
    }
    items.push(page);
    previous = page;
  }
  return items;
}

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M12.5 4.5L7 10l5.5 5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M7.5 4.5L13 10l-5.5 5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  disabled = false,
  siblingCount = 1,
}: PaginationProps) {
  const total = Math.max(1, Math.floor(totalPages));
  const current = Math.min(Math.max(1, Math.floor(currentPage)), total);
  const items = getPageItems(current, total, siblingCount);

  const goTo = (page: number) => {
    if (!disabled) {
      onPageChange?.(page);
    }
  };

  return (
    <nav
      aria-label="Pagination"
      aria-disabled={disabled || undefined}
      className={styles.Pagination}
    >
      <ul className={styles.List}>
        <li>
          <button
            type="button"
            className={`${styles.Control} ${styles.Prev}`}
            aria-label="Previous page"
            disabled={disabled || current <= 1}
            onClick={() => goTo(current - 1)}
          >
            <ChevronLeftIcon />
          </button>
        </li>
        {items.map((item, index) =>
          item === "ellipsis" ? (
            <li key={`ellipsis-${index}`}>
              <span className={styles.Ellipsis} aria-hidden="true">
                …
              </span>
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                className={`${styles.Control} ${styles.Page}`}
                aria-current={item === current ? "page" : undefined}
                disabled={disabled}
                onClick={() => goTo(item)}
              >
                {item}
              </button>
            </li>
          ),
        )}
        <li>
          <button
            type="button"
            className={`${styles.Control} ${styles.Next}`}
            aria-label="Next page"
            disabled={disabled || current >= total}
            onClick={() => goTo(current + 1)}
          >
            <ChevronRightIcon />
          </button>
        </li>
      </ul>
    </nav>
  );
}
