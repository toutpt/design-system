import { useState } from "react";
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useLegacyTable,
  type LegacyReactTable,
  type LegacyTableOptions,
} from "@tanstack/react-table/legacy";
import {
  type FilterFn,
  type PaginationState,
  type RowData,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";
import { rankItem } from "@tanstack/match-sorter-utils";

/**
 * Table options accepted by {@link useLumenTable} and `LumenTable`.
 * Row models are wired by the hook; everything else is passed through
 * to `useLegacyTable` unchanged.
 */
export type LumenTableOptions<TData extends RowData> = Omit<
  LegacyTableOptions<TData>,
  | "getCoreRowModel"
  | "getSortedRowModel"
  | "getFilteredRowModel"
  | "getPaginationRowModel"
>;

/** Rank-based global filter, same behavior as material-react-table's fuzzy filter. */
const fuzzyFilter: FilterFn<any, any> = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value);
  addMeta?.({ itemRank });
  return itemRank.passed;
};

/**
 * Creates a TanStack table instance with lumen defaults: sorted, filtered
 * and paginated row models plus a fuzzy global filter are always wired.
 * Sorting, global filter, row selection and pagination state are managed
 * internally unless controlled through `state` / `onXChange` options.
 */
export function useLumenTable<TData extends RowData>(
  options: LumenTableOptions<TData>,
): LegacyReactTable<TData> {
  const {
    initialState,
    state,
    onSortingChange,
    onGlobalFilterChange,
    onRowSelectionChange,
    onPaginationChange,
    ...rest
  } = options;

  const [sorting, setSorting] = useState<SortingState>(
    () => initialState?.sorting ?? [],
  );
  const [globalFilter, setGlobalFilter] = useState<unknown>(
    () => initialState?.globalFilter ?? "",
  );
  const [rowSelection, setRowSelection] = useState<RowSelectionState>(
    () => initialState?.rowSelection ?? {},
  );
  const [_pagination, setPagination] = useState<PaginationState>(
    () => ({ pageIndex: 0, pageSize: 10, ...initialState?.pagination }),
  );

  return useLegacyTable<TData>({
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: fuzzyFilter,
    ...rest,
    state: {
      ...initialState,
      ...state,
      sorting: state?.sorting ?? sorting,
      globalFilter: state?.globalFilter ?? globalFilter,
      rowSelection: state?.rowSelection ?? rowSelection,
      pagination: {
        pageIndex: 0,
        pageSize: 10,
        ...initialState?.pagination,
        ...state?.pagination,
      },
    },
    onSortingChange: (updater) => {
      setSorting(updater);
      onSortingChange?.(updater);
    },
    onGlobalFilterChange: (updater) => {
      setGlobalFilter(updater);
      onGlobalFilterChange?.(updater);
    },
    onRowSelectionChange: (updater) => {
      setRowSelection(updater);
      onRowSelectionChange?.(updater);
    },
    onPaginationChange: (updater) => {
      setPagination(updater);
      onPaginationChange?.(updater);
    },
  });
}
