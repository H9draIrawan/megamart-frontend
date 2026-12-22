import TableList, { type TableColumn } from "./TableList";
import TablePagination from "./TablePagination";
import TableToolbar, {
	type ToolbarAction,
	type ToolbarFilter,
} from "./TableToolbar";

export interface TableToolbarProps {
	actions: ToolbarAction[];
	searchPlaceholder: string;
	onSearchSubmit: (value: string) => void;
	toolbarFilter: ToolbarFilter;
}

export interface TableListProps<T> {
	columns: TableColumn<T>[];
	data: T[];
	onRowDoubleClick: (row: T) => void;
}

export interface TablePaginationProps {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}

interface TableSectionProps<T> {
	tableToolbarProps: TableToolbarProps;
	tableListProps: TableListProps<T>;
	tablePaginationProps: TablePaginationProps;
}

function TableSection<T>({
	tableToolbarProps,
	tableListProps,
	tablePaginationProps,
}: TableSectionProps<T>) {
	return (
		<section className="overflow-hidden rounded-[10px] bg-white">
			<TableToolbar
				actions={tableToolbarProps.actions}
				searchPlaceholder={tableToolbarProps.searchPlaceholder}
				onSearchSubmit={tableToolbarProps.onSearchSubmit}
				toolbarFilter={tableToolbarProps.toolbarFilter}
			/>
			<TableList
				columns={tableListProps.columns}
				data={tableListProps.data}
				onRowDoubleClick={tableListProps.onRowDoubleClick}
			/>
			<TablePagination
				currentPage={tablePaginationProps.currentPage}
				totalPages={tablePaginationProps.totalPages}
				onPageChange={tablePaginationProps.onPageChange}
			/>
		</section>
	);
}

export default TableSection;
