import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import type { ProductData } from "@/types/product";
import { LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import ProductGrid from "../components/ProductGrid";
import ProductHeader from "../components/ProductHeader";
import type { ProductToolbarProps } from "../components/ProductToolbar";
import { productService } from "../services/productService";
import ProductToolbar from "../components/ProductToolbar";
import ProductPagination from "../components/ProductPagination";

function ProductAllPage() {
	const [loading, setLoading] = useState(true);
	const [products, setProducts] = useState<ProductData>();
	const [filter, setFilter] = useState({
		category: "",
		sort_by: "createdAt",
	});
	const [search, setSearch] = useState("");
	const [page, setPage] = useState(1);
	const [limit] = useState(25);
	const [sort, setSort] = useState("desc");

	useEffect(() => {
		let isMounted = true;

		const loadedProduct = async () => {
			try {
				const result = await productService.getAllProducts(
					search,
					filter,
					page,
					limit,
					sort,
				);
				setProducts(result.data);
			} finally {
				if (isMounted) setLoading(false);
			}
		};

		void loadedProduct();
		return () => {
			isMounted = false;
		};
	}, [search, page, limit, sort, filter]);

	const productToolbarProps: ProductToolbarProps = {
		onSearchSubmit: (value: string) => setSearch(value),
		onFilterChange: (key: string, value: string) =>
			setFilter((current) => ({
				...current,
				[key]: value,
			})),
		fields: [
			{
				key: "category",
				label: "Category",
				value: filter.category ?? "",
				options: [
					{ label: "All", value: "" },
					{ label: "Food & Drink", value: "food & drink" },
					{ label: "Household & Kitchen", value: "household & kitchen" },
					{ label: "Fashion", value: "fashion" },
					{ label: "Electronic", value: "electronic" },
					{ label: "Gadgets & Accessories", value: "gadgets & accessories" },
					{ label: "Beauty & Selfcare", value: "beauty & selfcare" },
					{ label: "Health", value: "health" },
					{ label: "Sports & Outdoors", value: "sports & outdoors" },
					{ label: "Toys & Hobbies", value: "toys & hobbies" },
					{ label: "Furniture & Decor", value: "furniture & decor" },
					{ label: "Books & Stationery", value: "books & stationery" },
					{ label: "Babies & Children", value: "babies & children" },
					{ label: "Automotive", value: "automotive" },
					{ label: "Pet", value: "pet" },
					{ label: "Office Supplies", value: "office supplies" },
					{ label: "Other", value: "other" },
				],
			},
			{
				key: "sort_by",
				label: "Sort By",
				value: filter.sort_by ?? "createdAt",
				options: [
					{ label: "Date", value: "createdAt" },
					{ label: "Price", value: "price" },
					{ label: "Discount", value: "discount" },
					{ label: "Stock", value: "stock" },
				],
			},
		],
		handleSortDirection: () =>
			setSort((current) => (current === "desc" ? "asc" : "desc")),
		showHeader: false,
		showToolbar: true,
	};

	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<ProductHeader />
				<ProductToolbar
					onSearchSubmit={productToolbarProps.onSearchSubmit}
					onFilterChange={productToolbarProps.onFilterChange}
					fields={productToolbarProps.fields}
					handleSortDirection={productToolbarProps.handleSortDirection}
					showHeader={productToolbarProps.showHeader}
					showToolbar={productToolbarProps.showToolbar}
				/>
				{loading ? (
					<div
						className="flex min-h-screen items-center justify-center"
						role="status"
						aria-label="Loading"
					>
						<LoaderCircle className="h-10 w-10 animate-spin text-blue-600" />
					</div>
				) : (
					<ProductGrid products={products?.data!} />
				)}
				<ProductPagination
					currentPage={page}
					totalPages={products?.totalPages!}
					onPageChange={(value: number) => setPage(value)}
				/>
			</main>
			<Footer />
		</div>
	);
}

export default ProductAllPage;
