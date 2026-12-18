import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import type { User } from "@/types/user";
import {
	ArrowUpDown,
	Plus,
	ShieldCheck,
	SlidersHorizontal,
	Trash,
	UserRound,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import TableSection, {
	type TableListProps,
	type TablePaginationProps,
	type TableToolbarProps,
} from "../components/TableSection";

function ReadUserPage() {
	const navigate = useNavigate();
	const [open, setOpen] = useState(false);
	const [users, setUsers] = useState([]);
	const [filter, setFilter] = useState({
		search: "",
		role: "",
		status: "",
		page: 1,
		limit: 10,
		sort: "desc",
	});

	const tableToolbarProps: TableToolbarProps = {
		actions: [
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
		],
		searchPlaceholder: "Search User",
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
					key: "role",
					label: "Role",
					value: filter.role ?? "",
					options: [
						{ label: "All", value: "" },
						{ label: "Admin", value: "admin" },
						{ label: "Editor", value: "editor" },
						{ label: "Viewer", value: "viewer" },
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
			],
			onFilterChange: (key: string, value: string) =>
				setFilter((current) =>
					key === "role"
						? { ...current, role: value, page: 1 }
						: key === "status"
							? { ...current, status: value, page: 1 }
							: current,
				),
			onFilterReset: () =>
				setFilter((current) => ({
					...current,
					role: "",
					status: "",
					page: 1,
				})),
		},
	};

	const tableListProps: TableListProps<User> = {
		columns: [
			{
				header: (
					<Checkbox
						aria-label="Select all users"
						className="size-3.5 rounded-sm"
					/>
				),
				render: (user: User) => (
					<Checkbox
						aria-label={`Select ${user.username}`}
						className="size-3.5 rounded-sm"
					/>
				),
			},
			{
				header: "User",
				render: (user: User) => (
					<div className="flex flex-col">
						<span className="block font-medium">{user.username}</span>
						<span className="block text-slate-500">{user.email}</span>
					</div>
				),
			},
			{
				header: "Role",
				render: (user: User) => {
					const role = {
						Admin: {
							icon: <ShieldCheck aria-hidden="true" className="size-3.5" />,
							color: "bg-violet-50 text-violet-700",
						},
						Customer: {
							icon: <UserRound aria-hidden="true" className="size-3.5" />,
							color: "bg-sky-50 text-sky-700",
						},
					};
					const roleStyle = role[user.role as keyof typeof role];

					return (
						<span
							className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${roleStyle?.color}`}
						>
							{roleStyle?.icon}
							{user.role}
						</span>
					);
				},
			},
			{
				header: "Status",
				render: (user: User) => {
					const status: Record<User["status"], string> = {
						Active: "bg-emerald-50 text-emerald-600",
						Pending: "bg-amber-50 text-amber-600",
						Suspended: "bg-slate-100 text-slate-500",
						Deleted: "bg-rose-50 text-rose-600",
					};
					return (
						<span
							className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${status[user.status]}`}
						>
							<span className="size-1.5 rounded-full bg-current" />
							{user.status}
						</span>
					);
				},
			},
			{
				header: "Action",
				render: (user: User) => (
					<div className="flex items-center gap-1 pr-2">
						{user.status === "Deleted" && (
							<Button
								type="button"
								aria-label={`Delete ${user.username}`}
								title={`Delete ${user.username}`}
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
		data: users,
		onRowDoubleClick: (user: User) =>
			navigate("/dashboard/users/update", { state: user._id }),
	};

	const tablePaginationProps: TablePaginationProps = {
		currentPage: filter.page,
		pageCount: 10,
		onPageChange: (value: number) => {
			setFilter((current) => ({
				...current,
				page: value,
			}));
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
					tableListProps={tableListProps}
					tablePaginationProps={tablePaginationProps}
				/>
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default ReadUserPage;
