import TableList, { type TableColumn } from "./TableList";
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

interface TableSectionProps<T> {
	title: string;
	tableToolbarProps: TableToolbarProps;
	tableListProps: TableListProps<T>;
}

function TableSection<T>({
	title,
	tableToolbarProps,
	tableListProps,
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
		</section>
	);
}

export default TableSection;
