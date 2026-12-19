import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { LucideIcon } from "lucide-react";
import { Search } from "lucide-react";
import { useState } from "react";
import ToolbarContent, { type ToolbarFilterField } from "./ToolbarContent";

export interface ToolbarFilter {
	open: boolean;
	fields: ToolbarFilterField[];
	onFilterReset: () => void;
	onFilterSubmit: (value: Record<string, unknown>) => void;
}

export interface ToolbarAction {
	icon: LucideIcon;
	onClick: () => void;
}

interface TableToolbarProps {
	actions: ToolbarAction[];
	searchPlaceholder: string;
	onSearchSubmit: (value: string) => void;
	toolbarFilter: ToolbarFilter;
}

function TableToolbar({
	actions,
	searchPlaceholder,
	onSearchSubmit,
	toolbarFilter,
}: TableToolbarProps) {
	const [search, setSearch] = useState("");
	return (
		<div>
			<div className="flex items-center gap-2 border-b border-slate-100 px-5 py-2">
				{actions.map(({ icon: Icon, onClick }, index) => (
					<Button
						key={index}
						type="button"
						variant="ghost"
						size="icon"
						className="rounded-md text-slate-600 hover:bg-slate-100"
						onClick={onClick}
					>
						<Icon size={16} />
					</Button>
				))}
				<Label className="ml-auto flex h-8 w-55 items-center gap-2 rounded-md border border-slate-200 px-2.5 text-slate-400">
					<Search size={14} />
					<Input
						aria-label={searchPlaceholder}
						className="h-auto min-w-0 flex-1 border-0 bg-transparent p-0 text-[12px] shadow-none outline-none placeholder:text-slate-300 focus-visible:ring-0 md:text-[12px]"
						placeholder={searchPlaceholder}
						onChange={(event) => setSearch(event.target.value)}
						onKeyDown={(event) => {
							if (event.key === "Enter") {
								onSearchSubmit(search);
							}
						}}
					/>
				</Label>
			</div>
			{toolbarFilter?.open && (
				<ToolbarContent
					fields={toolbarFilter.fields}
					onFilterReset={toolbarFilter.onFilterReset}
					onFilterSubmit={toolbarFilter.onFilterSubmit}
				/>
			)}
		</div>
	);
}

export default TableToolbar;
