import { Button } from "@/components/ui/button";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import type { Product, ProductData } from "@/types/product";
import { formatDateTime, formatPrice } from "@/utils/formatData";
import {
	ArrowUpDown,
	LoaderCircle,
	Plus,
	SlidersHorizontal,
	Trash,
} from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import TableSection, {
	type TableListProps,
	type TablePaginationProps,
	type TableToolbarProps,
} from "../components/TableSection";
import { productService } from "../services/productService";

function ReadProductPage() {
	const navigate = useNavigate();
	const [loading, setLoading] = useState(true);
	const [open, setOpen] = useState(false);
	const [products, setProducts] = useState<ProductData>();
	const [filter, setFilter] = useState({
		category: "",
		status: "",
		sort_by: "createdAt",
		start_date: "",
		end_date: "",
	});
	const [search, setSearch] = useState("");
	const [page, setPage] = useState(1);
	const [limit] = useState(10);
	const [sort, setSort] = useState("desc");

	useEffect(() => {
		let isMounted = true;

		const loadedProducts = async () => {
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

		void loadedProducts();
		return () => {
			isMounted = false;
		};
	}, [search, page, limit, sort, filter]);

	const tableToolbarProps: TableToolbarProps = {
		actions: [
			{
				icon: Plus,
				onClick: () =>
					navigate("/dashboard/products/create", { replace: true }),
			},
			{
				icon: SlidersHorizontal,
				onClick: () => setOpen((open) => !open),
			},
			{
				icon: ArrowUpDown,
				onClick: () => {
					setSort((current) => (current === "desc" ? "asc" : "desc"));
				},
			},
		],
		searchPlaceholder: "Search Product",
		onSearchSubmit: (value: string) => setSearch(value),
		toolbarFilter: {
			open: open,
			fields: [
				{
					key: "category",
					label: "Category",
					value: filter.category ?? "",
					type: "select",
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
					key: "status",
					label: "Status",
					value: filter.status ?? "",
					type: "select",
					options: [
						{ label: "All", value: "" },
						{ label: "Draft", value: "draft" },
						{ label: "Active", value: "active" },
						{ label: "Inactive", value: "inactive" },
						{ label: "Archived", value: "archived" },
					],
				},
				{
					key: "sort_by",
					label: "Sort By",
					value: filter.sort_by ?? "",
					type: "select",
					options: [
						{ label: "Created At", value: "createdAt" },
						{ label: "Price", value: "price" },
						{ label: "Discount", value: "discount" },
						{ label: "Stock", value: "stock" },
					],
				},
				{
					key: "start_date",
					label: "Start Date",
					value: filter.start_date ?? "",
					type: "date",
				},
				{
					key: "end_date",
					label: "End Date",
					value: filter.end_date ?? "",
					type: "date",
				},
			],
			onFilterReset: () =>
				setFilter({
					category: "",
					status: "",
					sort_by: "createdAt",
					start_date: "",
					end_date: "",
				}),
			onFilterSubmit: (value: Record<string, unknown>) => {
				setFilter({
					category: String(value.category ?? ""),
					status: String(value.status ?? ""),
					sort_by: String(value.sort_by ?? ""),
					start_date: String(value.start_date ?? ""),
					end_date: String(value.end_date ?? ""),
				});
			},
		},
	};

	const tableListProps: TableListProps<Product> = {
		columns: [
			{
				header: "ID",
				render: (product: Product) => (
					<div className="flex flex-col">
						<span className="block font-medium">{product._id}</span>
					</div>
				),
			},
			{
				header: "Name",
				render: (product: Product) => (
					<div className="flex flex-col">
						<span className="block font-medium">{product.name}</span>
					</div>
				),
			},
			{
				header: "SKU",
				render: (product: Product) => (
					<div className="flex flex-col">
						<span className="block font-medium">{product.sku}</span>
					</div>
				),
			},
			{
				header: "Description",
				render: (product: Product) => (
					<div className="flex flex-col">
						<span className="block font-medium">{product.description}</span>
					</div>
				),
			},
			{
				header: "Category",
				render: (product: Product) => (
					<div className="flex flex-col">
						<span className="block font-medium">{product.category}</span>
					</div>
				),
			},
			{
				header: "Price",
				render: (product: Product) => (
					<div className="flex flex-col">
						<span className="block font-medium">
							{formatPrice(product.price)}
						</span>
					</div>
				),
			},
			{
				header: "Discount",
				render: (product: Product) => (
					<div className="flex flex-col">
						<span className="block font-medium text-center">{`${product.discount}%`}</span>
					</div>
				),
			},
			{
				header: "Stock",
				render: (product: Product) => (
					<div className="flex flex-col">
						<span className="block font-medium text-center">
							{product.stock}
						</span>
					</div>
				),
			},
			{
				header: "Status",
				render: (product: Product) => {
					const status: Record<Product["status"], string> = {
						active: "bg-emerald-50 text-emerald-600",
						inactive: "bg-amber-50 text-amber-600",
						archived: "bg-slate-100 text-slate-500",
						draft: "bg-rose-50 text-rose-600",
					};
					return (
						<span
							className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 uppercase ${status[product.status]}`}
						>
							<span className="size-1.5 rounded-full bg-current" />
							{product.status}
						</span>
					);
				},
			},
			{
				header: "CreatedAt",
				render: (product: Product) => (
					<div className="flex flex-col">
						<span className="block text-sm">
							{formatDateTime(product.createdAt)}
						</span>
					</div>
				),
			},
			{
				header: "UpdatedAt",
				render: (product: Product) => (
					<div className="flex flex-col">
						<span className="block text-sm">
							{formatDateTime(product.updatedAt)}
						</span>
					</div>
				),
			},
			{
				header: "Action",
				render: (product: Product) => (
					<div className="flex items-center gap-1 pr-2">
						{product.status === "inactive" && (
							<Button
								type="button"
								aria-label={`Delete ${product.name}`}
								title={`Delete ${product.name}`}
								variant="ghost"
								size="icon"
								className="text-rose-500 hover:bg-rose-50 hover:text-rose-600"
							>
								<Trash className="size-5" />
							</Button>
						)}
					</div>
				),
			},
		],
		data: products?.data!,
		onRowDoubleClick: (product: Product) =>
			navigate("/dashboard/products/update", { state: product._id }),
	};

	const tablePaginationProps: TablePaginationProps = {
		currentPage: page,
		totalPages: products?.totalPages!,
		onPageChange: (value: number) => setPage(value),
	};

	return (
		<SidebarProvider
			className="min-h-screen bg-[#f5f5f5]"
			style={{ "--sidebar-width": "10rem" } as CSSProperties}
		>
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				{loading ? (
					<div
						className="flex min-h-screen items-center justify-center"
						role="status"
						aria-label="Loading"
					>
						<LoaderCircle className="h-10 w-10 animate-spin text-blue-600" />
					</div>
				) : (
					<TableSection
						tableToolbarProps={tableToolbarProps}
						tableListProps={tableListProps}
						tablePaginationProps={tablePaginationProps}
					/>
				)}
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default ReadProductPage;
