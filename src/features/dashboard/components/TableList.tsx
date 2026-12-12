import type { Key, ReactNode } from "react";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

export interface TableColumn<T> {
	key: string;
	header: ReactNode;
	headerClassName?: string;
	cellClassName?: string;
	render: (row: T, index: number) => ReactNode;
}

interface TableListProps<T> {
	columns: TableColumn<T>[];
	data: T[];
	getRowKey: (row: T, index: number) => Key;
	minWidth?: string;
	rowClassName?: string;
	onRowDoubleClick?: (row: T) => void;
}

function TableList<T>({
	columns,
	data,
	getRowKey,
	minWidth = "min-w-190",
	rowClassName = "h-14.5 border-b border-slate-50 text-slate-800 hover:bg-slate-50/70",
	onRowDoubleClick,
}: TableListProps<T>) {
	return (
		<Table className={`w-full ${minWidth} border-collapse text-left`}>
			<TableHeader>
				<TableRow className="h-10 border-b border-slate-100 text-slate-400 hover:bg-transparent">
					{columns.map((column) => (
						<TableHead
							key={column.key}
							className={`p-0 font-normal ${column.headerClassName ?? ""}`}
						>
							{column.header}
						</TableHead>
					))}
				</TableRow>
			</TableHeader>
			<TableBody>
				{data.map((row, index) => (
					<TableRow
						key={getRowKey(row, index)}
						className={`${rowClassName}${onRowDoubleClick ? " cursor-pointer" : ""}`}
						onDoubleClick={(event) => {
							if (!onRowDoubleClick) return;
							if (
								event.target instanceof Element &&
								event.target.closest(
									'button, input, select, textarea, a, [role="checkbox"]',
								)
							) {
								return;
							}
							onRowDoubleClick(row);
						}}
					>
						{columns.map((column) => (
							<TableCell
								key={column.key}
								className={`p-0 whitespace-normal ${column.cellClassName ?? ""}`}
							>
								{column.render(row, index)}
							</TableCell>
						))}
					</TableRow>
				))}
			</TableBody>
		</Table>
	);
}

export default TableList;
