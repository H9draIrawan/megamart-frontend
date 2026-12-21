import { Button } from "@/components/ui/button";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import type { Order, OrderData } from "@/types/order";
import { formatDateTime, formatPrice } from "@/utils/formatData";
import {
    ArrowUpDown,
    Ban,
    LoaderCircle,
    SlidersHorizontal,
    Truck,
} from "lucide-react";
import { type CSSProperties, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import TableSection, {
    type TableListProps,
    type TablePaginationProps,
    type TableToolbarProps,
} from "../components/TableSection";
import { orderService } from "../services/orderService";

function ReadOrderPage() {
	const navigate = useNavigate();
	const [loading, setLoading] = useState(true);
	const [open, setOpen] = useState(false);
	const [orders, setOrders] = useState<OrderData>();
	const [filter, setFilter] = useState({
		status: "",
		start_date: "",
		end_date: "",
	});
	const [search, setSearch] = useState("");
	const [page, setPage] = useState(1);
	const [limit] = useState(10);
	const [sort, setSort] = useState("desc");

	useEffect(() => {
		let isMounted = true;

		const loadedUsers = async () => {
			try {
				const result = await orderService.getAllOrders(
					search,
					filter,
					page,
					limit,
					sort,
				);
				setOrders(result.data);
			} finally {
				if (isMounted) setLoading(false);
			}
		};

		void loadedUsers();
		return () => {
			isMounted = false;
		};
	}, [search, page, limit, sort, filter]);

	const tableToolbarProps: TableToolbarProps = {
		actions: [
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
		searchPlaceholder: "Search Order",
		onSearchSubmit: (value: string) => setSearch(value),
		toolbarFilter: {
			open: open,
			fields: [
				{
					key: "status",
					label: "Status",
					value: filter.status ?? "",
					type : "select",
					options: [
						{ label: "All", value: "" },
						{ label: "Unpaid", value: "unpaid" },
						{ label: "Paid", value: "paid" },
						{ label: "Delivery", value: "delivery" },
						{ label: "Success", value: "success" },
						{ label: "Failed", value: "failed" },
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
			onFilterReset: () =>
				setFilter({
					status: "",
					start_date: "",
					end_date: "",
				}),
			onFilterSubmit: (value: Record<string, unknown>) =>
				setFilter({
					status: String(value.status ?? ""),
					start_date: String(value.start_date ?? ""),
					end_date: String(value.end_date ?? ""),
				}),
		},
	};

	const tableListProps: TableListProps<Order> = {
		columns: [
			{
				header: "ID",
				render: (order: Order) => (
					<div className="flex flex-col">
						<span className="block font-medium">{order._id}</span>
					</div>
				),
			},
			{
				header: "Customer Details",
				render: (order: Order) => (
					<div className="flex flex-col">
						<span className="block font-medium">
							{order.customer_details.username}
						</span>
						<span className="block text-slate-500">
							{order.customer_details.email}
						</span>
						<span className="block text-sm">
							{order.customer_details.phone ?? "not provided"}
						</span>
					</div>
				),
			},
			{
				header: "Shipping Address",
				render: (order: Order) => (
					<div className="flex flex-col">
						<span className="block text-sm">
							{`${order.customer_details.shipping_address.address}, ${order.customer_details.shipping_address.city}, ${order.customer_details.shipping_address.postal_code}`}
						</span>
					</div>
				),
			},
			{
				header: "Gross Amount",
				render: (order: Order) => (
					<div className="flex flex-col">
						<span className="block font-medium">
							{formatPrice(order.transaction_details.gross_amount)}
						</span>
					</div>
				),
			},
			{
				header: "Status",
				render: (order: Order) => {
					const status: Record<Order["status"], string> = {
						unpaid: "bg-purple-50 text-purple-500",
						paid: "bg-green-50 text-green-500",
						delivery: "bg-blue-50 text-blue-500",
						success: "bg-orange-50 text-orange-500",
						failed: "bg-red-50 text-red-500",
					};
					return (
						<span
							className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 uppercase ${status[order.status]}`}
						>
							<span className="size-1.5 rounded-full bg-current" />
							{order.status}
						</span>
					);
				},
			},
			{
				header: "CreatedAt",
				render: (order: Order) => (
					<div className="flex flex-col">
						<span className="block text-sm">
							{formatDateTime(order.createdAt)}
						</span>
					</div>
				),
			},
			{
				header: "UpdatedAt",
				render: (order: Order) => (
					<div className="flex flex-col">
						<span className="block text-sm">
							{formatDateTime(order.updatedAt)}
						</span>
					</div>
				),
			},
			{
				header: "Action",
				render: (order: Order) => (
					<div className="flex items-center gap-1 pr-2">
						{order.status === "unpaid" && (
							<Button
								type="button"
								aria-label={`Cancel ${order._id}`}
								title={`Cancel ${order._id}`}
								variant="ghost"
								size="icon"
								className="text-red-500 hover:bg-red-50 hover:text-red-600"
							>
								<Ban className="size-5" />
							</Button>
						)}
						{order.status === "paid" && (
							<Button
								type="button"
								aria-label={`Delivery ${order._id}`}
								title={`Delivery ${order._id}`}
								variant="ghost"
								size="icon"
								className="text-blue-500 hover:bg-blue-50 hover:text-blue-600"
							>
								<Truck className="size-5" />
							</Button>
						)}
					</div>
				),
			},
		],
		data: orders?.data!,
		onRowDoubleClick: (order: Order) =>
			navigate(`/dashboard/orders/read/${order._id}`, { state: order._id }),
	};

	const tablePaginationProps: TablePaginationProps = {
		currentPage: page,
		totalPages: orders?.totalPages!,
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
						title="Order List"
						tableToolbarProps={tableToolbarProps}
						tableListProps={tableListProps}
						tablePaginationProps={tablePaginationProps}
					/>
				)}
			</SidebarInset>
		</SidebarProvider>
	);
}

export default ReadOrderPage;
