import { Button } from "@/components/ui/button";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import type { Product } from "@/types/product";
import { formatDateTime, formatPrice } from "@/utils/formatData";
import { ArrowUpDown, Plus, SlidersHorizontal, Trash } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import TableSection, {
    type TableListProps,
    type TablePaginationProps,
    type TableToolbarProps,
} from "../components/TableSection";

function ReadProductPage() {
	const navigate = useNavigate();
	const [open, setOpen] = useState(false);
	const [products, setProducts] = useState([]);
	const [filter, setFilter] = useState({
		submit: false,
		search: "",
		category: "",
		status: "",
		start_date: "",
		end_date: "",
		page: 1,
		limit: 10,
		sort: "desc",
	});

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
					setFilter((current) =>
						current.sort === "asc"
							? { ...current, sort: "desc", page: 1 }
							: { ...current, sort: "asc", page: 1 },
					);
				},
			},
		],
		searchPlaceholder: "Search Product",
		onSearchChange: (value: string) =>
			setFilter((current) => ({
				...current,
				search: value,
				page: 1,
			})),
		toolbarFilter: {
			open: open,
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
					key: "status",
					label: "Status",
					value: filter.status ?? "",
					options: [
						{ label: "All", value: "" },
						{ label: "Draft", value: "draft" },
						{ label: "Active", value: "active" },
						{ label: "Inactive", value: "inactive" },
						{ label: "Archived", value: "archived" },
					],
				},
				{
					key: "start date",
					label: "Start Date",
					value: filter.start_date ?? "",
					type: "date",
				},
				{
					key: "end date",
					label: "End Date",
					value: filter.end_date ?? "",
					type: "date",
				},
			],
			onFilterChange: (key: string, value: string) =>
				setFilter((current) =>
					key === "category"
						? { ...current, category: value, page: 1 }
						: key === "status"
							? { ...current, status: value, page: 1 }
							: current,
				),
			onFilterReset: () =>
				setFilter((current) => ({
					...current,
					category: "",
					status: "",
					page: 1,
				})),
			onFilterSubmit: () =>
				setFilter((current) => ({
					...current,
					submit: true,
				})),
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
				header: "Product",
				render: (product: Product) => (
					<div className="flex flex-col">
						<span className="block font-medium">{product.name}</span>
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
				header: "Status",
				render: (product: Product) => {
					const status: Record<Product["status"], string> = {
						Active: "bg-emerald-50 text-emerald-600",
						Inactive: "bg-amber-50 text-amber-600",
						Archived: "bg-slate-100 text-slate-500",
						Draft: "bg-rose-50 text-rose-600",
					};
					return (
						<span
							className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${status[product.status]}`}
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
		data: products,
		onRowDoubleClick: (product: Product) =>
			navigate("/dashboard/products/update", { state: product._id }),
	};

	const tablePaginationProps: TablePaginationProps = {
		currentPage: filter.page,
		pageCount: 1,
		onPageChange: (value: number) => {
			setFilter((current) => ({
				...current,
				page: value,
			}));
		},
	};

	return (
		<SidebarProvider
			className="min-h-screen bg-[#f5f5f5]"
			style={{ "--sidebar-width": "10rem" } as CSSProperties}
		>
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<TableSection
					title="Product List"
					tableToolbarProps={tableToolbarProps}
					tableListProps={tableListProps}
					tablePaginationProps={tablePaginationProps}
				/>
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default ReadProductPage;
