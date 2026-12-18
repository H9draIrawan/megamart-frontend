import TableList, { type TableColumn } from "./TableList";
import TablePagination from "./TablePagination";
import TableToolbar, {
	type ToolbarAction,
	type ToolbarFilter,
} from "./TableToolbar";

export interface TableToolbarProps {
	actions: ToolbarAction[];
	searchPlaceholder?: string;
	onSearchChange?: (value: string) => void;
	toolbarFilter?: ToolbarFilter;
}

export interface TableListProps<T> {
	columns: TableColumn<T>[];
	data: T[];
	onRowDoubleClick?: (row: T) => void;
}

export interface TablePaginationProps {
	currentPage: number;
	pageCount: number;
	onPageChange?: (page: number) => void;
}

interface TableSectionProps<T> {
	title: string;
	tableToolbarProps: TableToolbarProps;
	tableListProps: TableListProps<T>;
	tablePaginationProps: TablePaginationProps;
}

function TableSection<T>({
	title,
	tableToolbarProps,
	tableListProps,
	tablePaginationProps,
}: TableSectionProps<T>) {
	return (
		<section className="overflow-hidden rounded-[10px] bg-white">
			<div className="px-5 pt-5 pb-3">
				<h1 className="text-[13px] font-semibold text-slate-900">{title}</h1>
			</div>
			<TableToolbar
				actions={tableToolbarProps.actions}
				searchPlaceholder={tableToolbarProps.searchPlaceholder}
				onSearchChange={tableToolbarProps.onSearchChange}
				toolbarFilter={tableToolbarProps.toolbarFilter}
			/>
			<TableList
				columns={tableListProps.columns}
				data={tableListProps.data}
				onRowDoubleClick={tableListProps.onRowDoubleClick}
			/>
			<TablePagination
				currentPage={tablePaginationProps.currentPage}
				pageCount={tablePaginationProps.pageCount}
				onPageChange={tablePaginationProps.onPageChange}
			/>
		</section>
	);
}

export default TableSection;
