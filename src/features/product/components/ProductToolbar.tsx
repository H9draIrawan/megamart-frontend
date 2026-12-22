import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import ToolbarSelect, { type ToolbarFilterField } from "./ToolbarSelect";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";

export interface ProductToolbarProps {
	onSearchSubmit?: (value: string) => void;
	fields?: ToolbarFilterField[];
	onFilterChange?: (key: string, value: string) => void;
	handleSortDirection?: () => void;
	showHeader?: boolean;
	showToolbar?: boolean;
}

function ProductToolbar({
	onSearchSubmit,
	fields,
	onFilterChange,
	handleSortDirection,
	showHeader = true,
	showToolbar = false,
}: ProductToolbarProps) {
	const [search, setSearch] = useState("");

	return (
		<div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
			{showHeader && (
				<div>
					<p className="text-xs font-medium text-sky-600">CURATED FOR YOU</p>
					<h2 className="mt-1 text-2xl font-bold tracking-tight">
						Popular products
					</h2>
					<p className="mt-1 text-sm text-gray-500">
						Discover what everyone's shopping right now.
					</p>
				</div>
			)}
			{showToolbar && (
				<div className="flex flex-col gap-3 sm:ml-auto sm:flex-row sm:items-center">
					<Label className="sr-only" htmlFor="product-search">
						Search products
					</Label>
					<Input
						id="product-search"
						type="search"
						value={search}
						placeholder="Search products..."
						onChange={(event) => setSearch(event.target.value)}
						onKeyDown={(event) => {
							if (event.key === "Enter") {
								onSearchSubmit?.(search);
							}
						}}
						className="h-10 w-full border-gray-200 bg-white px-3 text-sm text-gray-700 focus-visible:border-sky-400 focus-visible:ring-0 sm:w-56"
					/>
					{fields?.map((field) => (
						<Label
							key={field.key}
							className="flex items-center gap-2 text-sm text-gray-500"
						>
							{field.label}
							<ToolbarSelect field={field} onFilterChange={onFilterChange!} />
						</Label>
					))}
					<Button
						type="button"
						variant="ghost"
						size="icon"
						className="rounded-md text-slate-600 hover:bg-slate-100"
						onClick={handleSortDirection}
					>
						<ArrowUpDown />
					</Button>
				</div>
			)}
		</div>
	);
}

export default ProductToolbar;
