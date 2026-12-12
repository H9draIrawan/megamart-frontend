import { useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	ArrowUpDown,
	CalendarDays,
	MoreHorizontal,
	Plus,
	SlidersHorizontal,
} from "lucide-react";
import type { TableColumn } from "../components/TableList";
import TableList from "../components/TableList";
import TablePagination from "../components/TablePagination";
import TableSection from "../components/TableSection";
import TableToolbar from "../components/TableToolbar";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";

type OrderStatus =
	| "In Progress"
	| "Complete"
	| "Pending"
	| "Approved"
	| "Rejected";

interface Order {
	id: string;
	name: string;
	project: string;
	address: string;
	date: string;
	status: OrderStatus;
	avatar: string;
	color: string;
}

const orders: Order[] = [
	{
		id: "#CMP801",
		name: "Natali Craig",
		project: "Landing Page",
		address: "Meadow Lane Oakland",
		date: "Just now",
		status: "In Progress",
		avatar: "NC",
		color: "bg-slate-700",
	},
	{
		id: "#CMP802",
		name: "Kate Morrison",
		project: "CRM Admin pages",
		address: "Larry San Francisco",
		date: "A minute ago",
		status: "Complete",
		avatar: "KM",
		color: "bg-sky-700",
	},
	{
		id: "#CMP803",
		name: "Drew Cano",
		project: "Client Project",
		address: "Bagwell Avenue Dallas",
		date: "1 hour ago",
		status: "Pending",
		avatar: "DC",
		color: "bg-red-700",
	},
	{
		id: "#CMP804",
		name: "Orlando Diggs",
		project: "Admin Dashboard",
		address: "Washburn Baton Rouge",
		date: "Yesterday",
		status: "Approved",
		avatar: "OD",
		color: "bg-amber-700",
	},
	{
		id: "#CMP805",
		name: "Andi Lane",
		project: "App Landing Page",
		address: "Nest Lane Olivette",
		date: "Feb 2, 2023",
		status: "Rejected",
		avatar: "AL",
		color: "bg-rose-700",
	},
	{
		id: "#CMP806",
		name: "Mina Patel",
		project: "Mobile App",
		address: "Market Street San Francisco",
		date: "Feb 5, 2023",
		status: "In Progress",
		avatar: "MP",
		color: "bg-violet-700",
	},
	{
		id: "#CMP807",
		name: "Rafael Costa",
		project: "Brand Website",
		address: "King Street Seattle",
		date: "Feb 8, 2023",
		status: "Complete",
		avatar: "RC",
		color: "bg-teal-700",
	},
	{
		id: "#CMP808",
		name: "Jules Turner",
		project: "Analytics Dashboard",
		address: "Broadway New York",
		date: "Feb 12, 2023",
		status: "Pending",
		avatar: "JT",
		color: "bg-indigo-700",
	},
];

const statusStyles: Record<OrderStatus, string> = {
	"In Progress": "bg-blue-50 text-blue-500",
	Complete: "bg-emerald-50 text-emerald-500",
	Pending: "bg-sky-50 text-sky-500",
	Approved: "bg-amber-50 text-amber-500",
	Rejected: "bg-slate-100 text-slate-500",
};

const tableActions = [
	{ ariaLabel: "Add order", icon: Plus, iconSize: 16 },
	{ ariaLabel: "Filter orders", icon: SlidersHorizontal },
	{ ariaLabel: "Sort orders", icon: ArrowUpDown },
];

const pageSize = 5;

const orderColumns: TableColumn<Order>[] = [
	{
		key: "select",
		header: (
			<Checkbox
				aria-label="Select all"
				className="size-3.5 rounded-sm"
			/>
		),
		headerClassName: "w-12 px-5",
		cellClassName: "px-5",
		render: (order) => (
			<Checkbox
				aria-label={`Select ${order.id}`}
				className="size-3.5 rounded-sm"
			/>
		),
	},
	{
		key: "id",
		header: "Order ID",
		headerClassName: "w-[13%]",
		cellClassName: "font-medium",
		render: (order) => order.id,
	},
	{
		key: "user",
		header: "User",
		headerClassName: "w-[19%]",
		render: (order) => (
			<div className="flex items-center gap-2.5">
				<span
					className={`grid size-8 shrink-0 place-items-center rounded-full text-[9px] font-semibold text-white ${order.color}`}
				>
					{order.avatar}
				</span>
				<span>{order.name}</span>
			</div>
		),
	},
	{
		key: "project",
		header: "Project",
		headerClassName: "w-[14%]",
		render: (order) => order.project,
	},
	{
		key: "address",
		header: "Address",
		headerClassName: "w-[18%]",
		render: (order) => order.address,
	},
	{
		key: "date",
		header: "Date",
		headerClassName: "w-[15%]",
		render: (order) => (
			<span className="flex items-center gap-1.5">
				<CalendarDays size={13} className="text-slate-500" />
				{order.date}
			</span>
		),
	},
	{
		key: "status",
		header: "Status",
		headerClassName: "w-[14%]",
		render: (order) => (
			<span
				className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${statusStyles[order.status]}`}
			>
				<span className="size-1.5 rounded-full bg-current" />
				{order.status}
			</span>
		),
	},
	{
		key: "actions",
		header: "",
		headerClassName: "w-9",
		render: () => (
			<Button
				type="button"
				aria-label="More options"
				variant="ghost"
				size="icon"
				className="size-7 text-slate-400"
			>
				<MoreHorizontal size={16} />
			</Button>
		),
	},
];

function OrderPage() {
	const [search, setSearch] = useState("");
	const [currentPage, setCurrentPage] = useState(1);
	const filteredOrders = orders.filter((order) =>
		`${order.id} ${order.name} ${order.project} ${order.address} ${order.status}`
			.toLowerCase()
			.includes(search.toLowerCase()),
	);
	const pageCount = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
	const visibleOrders = filteredOrders.slice(
		(currentPage - 1) * pageSize,
		currentPage * pageSize,
	);

	return (
		<SidebarProvider className="min-h-screen bg-[#f5f5f5]">
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<TableSection title="Order List">
					<TableToolbar
						actions={tableActions}
						searchPlaceholder="Search orders"
						onSearchChange={(value) => {
							setSearch(value);
							setCurrentPage(1);
						}}
					/>
					<TableList
						columns={orderColumns}
						data={visibleOrders}
						getRowKey={(order) => order.id}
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

export default OrderPage;
