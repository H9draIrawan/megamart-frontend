import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type ProductSortOption = "Featured" | "Price: low to high" | "Top rated";

const sortOptions: ProductSortOption[] = [
	"Featured",
	"Price: low to high",
	"Top rated",
];

type ProductToolbarProps = {
	value: ProductSortOption;
	onChange: (value: ProductSortOption) => void;
	searchValue?: string;
	onSearchChange?: (value: string) => void;
	categoryValue?: string;
	categories?: string[];
	onCategoryChange?: (value: string) => void;
};

type ToolbarSelectProps = {
	value: string;
	options: string[];
	onChange: (value: string) => void;
};

function ToolbarSelect({ value, options, onChange }: ToolbarSelectProps) {
	return (
		<select
			value={value}
			onChange={(event) => onChange(event.target.value)}
			className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-sky-400"
		>
			{options.map((option) => (
				<option key={option}>{option}</option>
			))}
		</select>
	);
}

function ProductToolbar({
	value,
	onChange,
	searchValue,
	onSearchChange,
	categoryValue,
	categories = [],
	onCategoryChange,
}: ProductToolbarProps) {
	const [localSearchValue, setLocalSearchValue] = useState("");
	const [localCategoryValue, setLocalCategoryValue] =
		useState("All categories");
	const currentSearchValue = searchValue ?? localSearchValue;
	const currentCategoryValue = categoryValue ?? localCategoryValue;

	return (
		<div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
			<div>
				<p className="text-xs font-medium text-sky-600">CURATED FOR YOU</p>
				<h2 className="mt-1 text-2xl font-bold tracking-tight">
					Popular products
				</h2>
				<p className="mt-1 text-sm text-gray-500">
					Discover what everyone's shopping right now.
				</p>
			</div>
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
				<Label className="sr-only" htmlFor="product-search">
					Search products
				</Label>
				<Input
					id="product-search"
					type="search"
					value={currentSearchValue}
					placeholder="Search products..."
					onChange={(event) => {
						if (searchValue === undefined) {
							setLocalSearchValue(event.target.value);
						}
						onSearchChange?.(event.target.value);
					}}
					className="h-10 w-full border-gray-200 bg-white px-3 text-sm text-gray-700 focus-visible:border-sky-400 focus-visible:ring-0 sm:w-56"
				/>
				<Label className="flex items-center gap-2 text-sm text-gray-500">
					Category
					<ToolbarSelect
						value={currentCategoryValue}
						options={["All categories", ...categories]}
						onChange={(selectedCategory) => {
							if (categoryValue === undefined) {
								setLocalCategoryValue(selectedCategory);
							}
							onCategoryChange?.(selectedCategory);
						}}
					/>
				</Label>
				<Label className="flex items-center gap-2 text-sm text-gray-500">
					Sort by
					<ToolbarSelect
						value={value}
						options={sortOptions}
						onChange={(selectedValue) => {
							const selectedOption = sortOptions.find(
								(option) => option === selectedValue,
							);
							if (selectedOption) onChange(selectedOption);
						}}
					/>
				</Label>
			</div>
		</div>
	);
}

export default ProductToolbar;
