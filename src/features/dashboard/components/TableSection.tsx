import type { LucideIcon } from "lucide-react";
import TableToolbar from "./TableToolbar";

type ToolbarFilterField = {
	key: string;
	label: string;
	value: string;
	type?: "text" | "select";
	placeholder?: string;
	options?: Array<{ label: string; value: string }>;
};

type ToolbarFilter = {
	open: boolean;
	fields: ToolbarFilterField[];
	onFilterChange: (key: string, value: string) => void;
	onFilterReset: () => void;
};

type ToolbarAction = {
	icon: LucideIcon;
	onClick?: () => void;
};

type TableToolbarProps = {
	actions: ToolbarAction[];
	searchPlaceholder?: string;
	onSearchChange?: (value: string) => void;
	toolbarFilter?: ToolbarFilter;
};

type TableSectionProps = {
	title: string;
	tableToolbarProps: TableToolbarProps;
};

function TableSection({ title, tableToolbarProps }: TableSectionProps) {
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
		</section>
	);
}

export default TableSection;
