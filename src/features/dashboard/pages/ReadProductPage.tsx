import { useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	ArrowUpDown,
	MoreHorizontal,
	Package,
	Plus,
	SlidersHorizontal,
	Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { TableColumn } from "../components/TableList";
import TableList from "../components/TableList";
import TablePagination from "../components/TablePagination";
import TableSection from "../components/TableSection";
import TableToolbar from "../components/TableToolbar";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";

type ProductStatus = "Active" | "Low stock" | "Out of stock";

interface Product {
	id: string;
	name: string;
	category: string;
	price: string;
	stock: number;
	status: ProductStatus;
}

const initialProducts: Product[] = [
	{
		id: "PRD-1001",
		name: "Wireless Headphones",
		category: "Electronics",
		price: "$89.00",
		stock: 124,
		status: "Active",
	},
	{
		id: "PRD-1002",
		name: "Travel Backpack",
		category: "Accessories",
		price: "$64.50",
		stock: 8,
		status: "Low stock",
	},
	{
		id: "PRD-1003",
		name: "Ceramic Coffee Mug",
		category: "Home",
		price: "$18.00",
		stock: 76,
		status: "Active",
	},
	{
		id: "PRD-1004",
		name: "Running Shoes",
		category: "Apparel",
		price: "$112.00",
		stock: 0,
		status: "Out of stock",
	},
	{
		id: "PRD-1005",
		name: "Desk Lamp",
		category: "Home",
		price: "$42.00",
		stock: 31,
		status: "Active",
	},
	{
		id: "PRD-1006",
		name: "Smart Watch",
		category: "Electronics",
		price: "$159.00",
		stock: 6,
		status: "Low stock",
	},
	{
		id: "PRD-1007",
		name: "Cotton T-Shirt",
		category: "Apparel",
		price: "$24.00",
		stock: 58,
		status: "Active",
	},
	{
		id: "PRD-1008",
		name: "Leather Wallet",
		category: "Accessories",
		price: "$49.00",
		stock: 0,
		status: "Out of stock",
	},
];

const statusStyles: Record<ProductStatus, string> = {
	Active: "bg-emerald-50 text-emerald-600",
	"Low stock": "bg-amber-50 text-amber-600",
	"Out of stock": "bg-slate-100 text-slate-500",
};

const tableActions = [
	{ ariaLabel: "Add product", icon: Plus, iconSize: 16 },
	{ ariaLabel: "Filter products", icon: SlidersHorizontal },
	{ ariaLabel: "Sort products", icon: ArrowUpDown },
];

const createProductColumns = (
	onDelete: (product: Product) => void,
): TableColumn<Product>[] => [
	{
		key: "select",
		header: (
			<Checkbox
				aria-label="Select all products"
				className="size-3.5 rounded-sm"
			/>
		),
		headerClassName: "w-12 px-5",
		cellClassName: "px-5",
		render: (product) => (
			<Checkbox
				aria-label={`Select ${product.name}`}
				className="size-3.5 rounded-sm"
			/>
		),
	},
	{
		key: "product",
		header: "Product",
		headerClassName: "w-[32%]",
		render: (product) => (
			<div className="flex items-center gap-2.5">
				<span className="grid size-8 place-items-center rounded-md bg-slate-100 text-slate-500">
					<Package size={16} />
				</span>
				<span className="font-medium">{product.name}</span>
			</div>
		),
	},
	{
		key: "category",
		header: "Category",
		headerClassName: "w-[18%]",
		render: (product) => product.category,
	},
	{
		key: "price",
		header: "Price",
		headerClassName: "w-[14%]",
		cellClassName: "font-medium",
		render: (product) => product.price,
	},
	{
		key: "stock",
		header: "Stock",
		headerClassName: "w-[12%]",
		render: (product) => product.stock,
	},
	{
		key: "status",
		header: "Status",
		headerClassName: "w-[16%]",
		render: (product) => (
			<span
				className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${statusStyles[product.status]}`}
			>
				<span className="size-1.5 rounded-full bg-current" />
				{product.status}
			</span>
		),
	},
	{
		key: "actions",
		header: "",
		headerClassName: "w-9",
		render: (product) => (
			<div className="flex items-center justify-end gap-1 pr-2">
				<Button
					type="button"
					aria-label={`Delete ${product.name}`}
					title={`Delete ${product.name}`}
					variant="ghost"
					size="icon"
					className="size-7 text-rose-500 hover:bg-rose-50 hover:text-rose-600"
					onClick={() => onDelete(product)}
				>
					<Trash2 size={15} />
				</Button>
				<Button
					type="button"
					aria-label="More product options"
					variant="ghost"
					size="icon"
					className="size-7 text-slate-400"
				>
					<MoreHorizontal size={16} />
				</Button>
			</div>
		),
	},
];

const pageSize = 5;

function ReadProductPage() {
	const navigate = useNavigate();
	const [products, setProducts] = useState(initialProducts);
	const [search, setSearch] = useState("");
	const [currentPage, setCurrentPage] = useState(1);
	const filteredProducts = products.filter((product) =>
		`${product.id} ${product.name} ${product.category} ${product.status}`
			.toLowerCase()
			.includes(search.toLowerCase()),
	);
	const pageCount = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
	const visibleProducts = filteredProducts.slice(
		(currentPage - 1) * pageSize,
		currentPage * pageSize,
	);
	const productColumns = createProductColumns((productToDelete) => {
		const remainingCount = filteredProducts.filter(
			(product) => product.id !== productToDelete.id,
		).length;
		setProducts((currentProducts) =>
			currentProducts.filter((product) => product.id !== productToDelete.id),
		);
		setCurrentPage((page) =>
			Math.min(page, Math.max(1, Math.ceil(remainingCount / pageSize))),
		);
	});

	return (
		<SidebarProvider className="min-h-screen bg-[#f5f5f5]">
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<TableSection title="Product List">
					<TableToolbar
						actions={tableActions}
						searchPlaceholder="Search products"
						onSearchChange={(value) => {
							setSearch(value);
							setCurrentPage(1);
						}}
					/>
					<TableList
						columns={productColumns}
						data={visibleProducts}
						getRowKey={(product) => product.id}
						minWidth="min-w-170"
						onRowDoubleClick={() => navigate("/dashboard/products/update")}
					/>
					<TablePagination
						currentPage={currentPage}
						pageCount={pageCount}
						onPageChange={setCurrentPage}
					/>
				</TableSection>
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default ReadProductPage;
