import { useState } from "react";

export type ProductSortOption = "Featured" | "Price: low to high" | "Top rated";

type ProductToolbarProps = {
	value: ProductSortOption;
	onChange: (value: ProductSortOption) => void;
	searchValue?: string;
	onSearchChange?: (value: string) => void;
	categoryValue?: string;
	categories?: string[];
	onCategoryChange?: (value: string) => void;
};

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
				<label className="sr-only" htmlFor="product-search">
					Search products
				</label>
				<input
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
					className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-sky-400"
				/>
				<label className="flex items-center gap-2 text-sm text-gray-500">
					Category
					<select
						value={currentCategoryValue}
						onChange={(event) => {
							if (categoryValue === undefined) {
								setLocalCategoryValue(event.target.value);
							}
							onCategoryChange?.(event.target.value);
						}}
						className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-sky-400"
					>
						<option>All categories</option>
						{categories.map((category) => (
							<option key={category}>{category}</option>
						))}
					</select>
				</label>
				<label className="flex items-center gap-2 text-sm text-gray-500">
					Sort by
					<select
						value={value}
						onChange={(event) =>
							onChange(event.target.value as ProductSortOption)
						}
						className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-sky-400"
					>
						<option>Featured</option>
						<option>Price: low to high</option>
						<option>Top rated</option>
					</select>
				</label>
			</div>
		</div>
	);
}

export default ProductToolbar;
