import { useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { ArrowUpDown, Plus, SlidersHorizontal } from "lucide-react";
import TableSection from "../components/TableSection";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import { useNavigate } from "react-router-dom";
import type { UserFilter } from "@/types/user";

// const statusStyles: Record<UserStatus, string> = {
// 	Active: "bg-emerald-50 text-emerald-600",
// 	Pending: "bg-amber-50 text-amber-600",
// 	Suspended: "bg-slate-100 text-slate-500",
// 	Deleted: "bg-rose-50 text-rose-600",
// };

// const createUserColumns = (
// 	onDelete: (user: User2) => void,
// ): TableColumn<User2>[] => [
// 	{
// 		key: "select",
// 		header: (
// 			<Checkbox aria-label="Select all users" className="size-3.5 rounded-sm" />
// 		),
// 		headerClassName: "w-12 px-5",
// 		cellClassName: "px-5",
// 		render: (user) => (
// 			<Checkbox
// 				aria-label={`Select ${user.name}`}
// 				className="size-3.5 rounded-sm"
// 			/>
// 		),
// 	},
// 	{
// 		key: "user",
// 		header: "User",
// 		headerClassName: "w-[30%]",
// 		render: (user) => (
// 			<div className="flex items-center gap-2.5">
// 				<span
// 					className={`grid size-8 shrink-0 place-items-center rounded-full text-[9px] font-semibold text-white ${user.color}`}
// 				>
// 					{user.avatar}
// 				</span>
// 				<span className="min-w-0">
// 					<span className="block font-medium">{user.name}</span>
// 					<span className="block text-slate-500">{user.email}</span>
// 				</span>
// 			</div>
// 		),
// 	},
// 	{
// 		key: "role",
// 		header: "Role",
// 		headerClassName: "w-[16%]",
// 		render: (user) => user.role,
// 	},
// 	{
// 		key: "joined",
// 		header: "Date joined",
// 		headerClassName: "w-[20%]",
// 		render: (user) => user.joined,
// 	},
// 	{
// 		key: "status",
// 		header: "Status",
// 		headerClassName: "w-[18%]",
// 		render: (user) => (
// 			<span
// 				className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${statusStyles[user.status]}`}
// 			>
// 				<span className="size-1.5 rounded-full bg-current" />
// 				{user.status}
// 			</span>
// 		),
// 	},
// 	{
// 		key: "actions",
// 		header: "",
// 		headerClassName: "w-9",
// 		render: (user) => (
// 			<div className="flex items-center justify-end gap-1 pr-2">
// 				{(user.status === "Pending" ||
// 					user.status === "Suspended" ||
// 					user.status === "Deleted") && (
// 					<Button
// 						type="button"
// 						aria-label={`Delete ${user.name}`}
// 						title={`Delete ${user.name}`}
// 						variant="ghost"
// 						size="icon"
// 						className="size-7 text-rose-500 hover:bg-rose-50 hover:text-rose-600"
// 						onClick={() => onDelete(user)}
// 					>
// 						<Trash2 size={15} />
// 					</Button>
// 				)}
// 				<Button
// 					type="button"
// 					aria-label="More user options"
// 					variant="ghost"
// 					size="icon"
// 					className="size-7 text-slate-400"
// 				>
// 					<MoreHorizontal size={16} />
// 				</Button>
// 			</div>
// 		),
// 	},
// ];

function ReadUserPage() {
	const navigate = useNavigate();
	const [open, setOpen] = useState(false);
	const [filter, setFilter] = useState<UserFilter>({
		search: "",
		role: "",
		status: "",
		page: 1,
		limit: 10,
		sort: "desc",
	});

	const tableActions = [
		{
			icon: Plus,
			onClick: () => navigate("/dashboard/users/create", { replace: true }),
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
	];

	const fields = [
		{
			key: "role",
			label: "Role",
			value: filter.role ?? "",
			options: [
				{ label: "All", value: "" },
				{ label: "Admin", value: "admin" },
				{ label: "Customer", value: "customer" },
			],
		},
		{
			key: "status",
			label: "Status",
			value: filter.status ?? "",
			options: [
				{ label: "All", value: "" },
				{ label: "Active", value: "active" },
				{ label: "Pending", value: "pending" },
				{ label: "Suspended", value: "suspended" },
				{ label: "Deleted", value: "deleted" },
			],
		},
	];

	const onSearchChange = (value: string) => {
		setFilter((current) => ({
			...current,
			search: value,
			page: 1,
		}));
	};

	const onFilterChange = (key: string, value: string) => {
		setFilter((current) =>
			key === "role"
				? { ...current, role: value, page: 1 }
				: key === "status"
					? { ...current, status: value, page: 1 }
					: current,
		);
	};

	const onFilterReset = () => {
		setFilter((current) => ({
			...current,
			role: "",
			status: "",
			page: 1,
		}));
	};

	const tableToolbarProps = {
		actions: tableActions,
		searchPlaceholder: "Search User",
		onSearchChange: onSearchChange,
		toolbar: {
			open: open,
			fields: fields,
			onFilterChange: onFilterChange,
			onFilterReset: onFilterReset,
		},
	};

	return (
		<SidebarProvider className="min-h-screen bg-[#f5f5f5]">
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<TableSection
					title="User List"
					tableToolbarProps={tableToolbarProps}
					// columns={userColumns}
					// data={visibleUsers}
					// getRowKey={(user) => user.id}
					// minWidth="min-w-170"
					// onRowDoubleClick={(user) =>
					// 	navigate("/dashboard/users/update", { state: user.id })
					// }
					// currentPage={currentPage}
					// pageCount={pageCount}
					// onPageChange={setCurrentPage}
				/>
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default ReadUserPage;
