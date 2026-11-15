import type { ReactNode } from "react";
import {
  flexRender,
  type RowData,
} from "@tanstack/react-table";
import { useLumenTable, type LumenTableOptions } from "./useLumenTable";
import styles from "./table.module.css";

export interface LumenTableProps<TData extends RowData>
  extends LumenTableOptions<TData> {
  /** TanStack column definitions. */
  columns: LumenTableOptions<TData>["columns"];
  /** Row data. */
  data: TData[];
  /** Accessible name for the table element. Defaults to "Data table". */
  "aria-label"?: string;
  /** Renders a loading row instead of data rows. */
  isLoading?: boolean;
  /** Row content rendered while `isLoading` is true. */
  loadingMessage?: ReactNode;
  /** Row content rendered when there are no rows to display. */
  emptyMessage?: ReactNode;
  /** Renders the global filter input. Defaults to true. */
  showGlobalFilter?: boolean;
  /** Renders the pagination footer. Defaults to true. */
  showPagination?: boolean;
  className?: string;
}

function SortIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M8 3l3 4H5z"
        fill="currentColor"
        className="arrow-up"
      />
      <path
        d="M8 13l-3-4h6z"
        fill="currentColor"
        className="arrow-down"
      />
    </svg>
  );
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

const pageSizeOptions = [5, 10, 20, 50];

/**
 * Data table for the lumen design system, built on TanStack Table.
 * Renders sortable headers, a global filter, row selection and
 * pagination, styled with `--lumen-*` semantic tokens.
 *
 * ```tsx
 * <LumenTable columns={columns} data={data} />
 * ```
 */
export function LumenTable<TData extends RowData>(
  props: LumenTableProps<TData>,
) {
  const {
    columns,
    data,
    "aria-label": ariaLabel = "Data table",
    isLoading = false,
    loadingMessage = "Loading…",
    emptyMessage = "No records to display",
    showGlobalFilter = true,
    showPagination = true,
    className,
    ...options
  } = props;

  const table = useLumenTable<TData>({ ...options, columns, data });

  const selectionEnabled = table.options.enableRowSelection ?? true;
  const globalFilterEnabled = table.options.enableGlobalFilter ?? true;

  const rows = table.getRowModel().rows;
  const columnCount =
    table.getVisibleLeafColumns().length + (selectionEnabled ? 1 : 0);
  const { pageIndex, pageSize } = table.getState().pagination;
  const pageCount = Math.max(table.getPageCount(), 1);
  const selectedCount = table.getSelectedRowModel().rows.length;
  const filteredCount = table.getFilteredRowModel().rows.length;

  const containerClasses = className
    ? `${styles.Container} ${className}`
    : styles.Container;

  return (
    <div className={containerClasses}>
      {showGlobalFilter && globalFilterEnabled ? (
        <div className={styles.Toolbar}>
          <input
            type="search"
            className={styles.GlobalFilter}
            value={(table.getState().globalFilter as string) ?? ""}
            onChange={(event) => table.setGlobalFilter(event.target.value)}
            placeholder="Search all columns…"
            aria-label="Search all columns"
          />
        </div>
      ) : null}
      <div className={styles.ScrollContainer}>
        <table className={styles.Table} aria-label={ariaLabel}>
          <thead className={styles.Head}>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className={styles.HeadRow}>
                {selectionEnabled ? (
                  <th className={styles.SelectHeadCell} scope="col">
                    <input
                      type="checkbox"
                      className={styles.Checkbox}
                      aria-label="Select all rows"
                      ref={(el) => {
                        if (el) el.indeterminate =
                          table.getIsSomeRowsSelected();
                      }}
                      checked={table.getIsAllRowsSelected()}
                      onChange={table.getToggleAllRowsSelectedHandler()}
                    />
                  </th>
                ) : null}
                {headerGroup.headers.map((header) => {
                  const sorted = header.column.getIsSorted();
                  const canSort = header.column.getCanSort();
                  return (
                    <th
                      key={header.id}
                      className={styles.HeadCell}
                      colSpan={header.colSpan}
                      scope="col"
                      aria-sort={
                        canSort
                          ? sorted === "asc"
                            ? "ascending"
                            : sorted === "desc"
                              ? "descending"
                              : "none"
                          : undefined
                      }
                    >
                      {header.isPlaceholder ? null : canSort ? (
                        <button
                          type="button"
                          className={styles.SortButton}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <span className={styles.HeadCellLabel}>
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                          </span>
                          <span
                            className={styles.SortIcon}
                            data-sorted={sorted || undefined}
                          >
                            <SortIcon />
                          </span>
                        </button>
                      ) : (
                        flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody className={styles.Body}>
            {isLoading ? (
              <tr className={styles.Row}>
                <td className={styles.Empty} colSpan={columnCount}>
                  {loadingMessage}
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr className={styles.Row}>
                <td className={styles.Empty} colSpan={columnCount}>
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className={styles.Row}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                  aria-selected={
                    selectionEnabled ? row.getIsSelected() : undefined
                  }
                >
                  {selectionEnabled ? (
                    <td className={styles.SelectCell}>
                      <input
                        type="checkbox"
                        className={styles.Checkbox}
                        aria-label="Select row"
                        ref={(el) => {
                          if (el) el.indeterminate = row.getIsSomeSelected();
                        }}
                        checked={row.getIsSelected()}
                        onChange={row.getToggleSelectedHandler()}
                      />
                    </td>
                  ) : null}
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className={styles.Cell}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {showPagination ? (
        <div className={styles.Pagination}>
          {selectionEnabled ? (
            <span className={styles.SelectedInfo}>
              {selectedCount} of {filteredCount} row(s) selected
            </span>
          ) : null}
          <label className={styles.PageSizeLabel}>
            Rows per page
            <select
              className={styles.PageSize}
              value={pageSize}
              onChange={(event) =>
                table.setPageSize(Number(event.target.value))
              }
              aria-label="Rows per page"
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
          <span className={styles.PageInfo}>
            Page {pageIndex + 1} of {pageCount}
          </span>
          <div className={styles.PageButtons}>
            <button
              type="button"
              className={styles.PageButton}
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              aria-label="Previous page"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className={styles.PageButton}
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              aria-label="Next page"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
