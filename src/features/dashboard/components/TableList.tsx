import type { ReactNode } from "react";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

export interface TableColumn<T> {
	header: ReactNode;
	render: (row: T, index: number) => ReactNode;
}

interface TableListProps<T> {
	columns: TableColumn<T>[];
	data: T[];
	onRowDoubleClick: (row: T) => void;
}

function TableList<T>({ columns, data, onRowDoubleClick }: TableListProps<T>) {
	return (
		<Table className="w-full min-w-190 border-collapse text-left">
			<TableHeader>
				<TableRow className="h-10 border-y border-slate-300 hover:bg-transparent">
					{columns.map((column, index) => (
						<TableHead key={index} className={`p-0 font-normal px-5`}>
							{column.header}
						</TableHead>
					))}
				</TableRow>
			</TableHeader>
			<TableBody>
				{data.map((row, index) => (
					<TableRow
						key={index}
						className={`h-14 border-y border-slate-200 text-slate-800 hover:bg-slate-50/70 cursor-pointer`}
						onDoubleClick={() => onRowDoubleClick(row)}
					>
						{columns.map((column, index) => (
							<TableCell key={index} className="p-0 whitespace-normal px-5">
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
