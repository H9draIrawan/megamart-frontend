import { Button } from "@/components/ui/button";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import type { User, UserData } from "@/types/user";
import { formatDateTime } from "@/utils/formatData";
import {
	ArrowUpDown,
	Ban,
	LoaderCircle,
	Plus,
	ShieldCheck,
	SlidersHorizontal,
	Trash,
	TrashOff,
	UserRound,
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
import { userService } from "../services/userService";

function ReadUserPage() {
	const navigate = useNavigate();
	const [loading, setLoading] = useState(true);
	const [open, setOpen] = useState(false);
	const [users, setUsers] = useState<UserData>();
	const [filter, setFilter] = useState({
		role: "",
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
				const result = await userService.getAllUsers(
					search,
					filter,
					page,
					limit,
					sort,
				);
				setUsers(result.data);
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
					setSort((current) => (current === "desc" ? "asc" : "desc"));
				},
			},
		],
		searchPlaceholder: "Search User",
		onSearchSubmit: (value: string) => setSearch(value),
		toolbarFilter: {
			open: open,
			fields: [
				{
					key: "role",
					label: "Role",
					value: filter.role ?? "",
					type: "select",
					options: [
						{ label: "All", value: "" },
						{ label: "Admin", value: "admin" },
						{ label: "Customer", value: "customer" },
						{ label: "Editor", value: "editor" },
						{ label: "Viewer", value: "viewer" },
					],
				},
				{
					key: "status",
					label: "Status",
					value: filter.status ?? "",
					type: "select",
					options: [
						{ label: "All", value: "" },
						{ label: "Active", value: "active" },
						{ label: "Pending", value: "pending" },
						{ label: "Suspended", value: "suspended" },
						{ label: "Deleted", value: "deleted" },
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
					role: "",
					status: "",
					start_date: "",
					end_date: "",
				}),
			onFilterSubmit: (value: Record<string, unknown>) =>
				setFilter({
					role: String(value.role ?? ""),
					status: String(value.status ?? ""),
					start_date: String(value.start_date ?? ""),
					end_date: String(value.end_date ?? ""),
				}),
		},
	};

	const tableListProps: TableListProps<User> = {
		columns: [
			{
				header: "ID",
				render: (user: User) => (
					<div className="flex flex-col">
						<span className="block font-medium">{user._id}</span>
					</div>
				),
			},
			{
				header: "User",
				render: (user: User) => (
					<div className="flex flex-col">
						<span className="block font-medium">{user.username}</span>
						<span className="block text-slate-500">{user.email}</span>
						<span className="block text-sm">
							{user.phone ?? "not provided"}
						</span>
					</div>
				),
			},
			{
				header: "Address",
				render: (user: User) => (
					<div className="flex flex-col">
						<span className="block text-sm">
							{user.address ?? "not provided"}, {user.city ?? "not provided"},{" "}
							{user.postal_code ?? "not provided"}
						</span>
					</div>
				),
			},
			{
				header: "Role",
				render: (user: User) => {
					const role = {
						admin: {
							icon: <ShieldCheck aria-hidden="true" className="size-3.5" />,
							color: "bg-violet-50 text-violet-700",
						},
						customer: {
							icon: <UserRound aria-hidden="true" className="size-3.5" />,
							color: "bg-sky-50 text-sky-700",
						},
					};
					const roleStyle = role[user.role as keyof typeof role];

					return (
						<span
							className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 uppercase ${roleStyle?.color}`}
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
						active: "bg-emerald-50 text-emerald-600",
						pending: "bg-amber-50 text-amber-600",
						suspended: "bg-slate-100 text-slate-500",
						deleted: "bg-rose-50 text-rose-600",
					};
					return (
						<span
							className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 uppercase ${status[user.status]}`}
						>
							<span className="size-1.5 rounded-full bg-current" />
							{user.status}
						</span>
					);
				},
			},
			{
				header: "CreatedAt",
				render: (user: User) => (
					<div className="flex flex-col">
						<span className="block text-sm">
							{formatDateTime(user.createdAt)}
						</span>
					</div>
				),
			},
			{
				header: "UpdatedAt",
				render: (user: User) => (
					<div className="flex flex-col">
						<span className="block text-sm">
							{formatDateTime(user.updatedAt)}
						</span>
					</div>
				),
			},
			{
				header: "Action",
				render: (user: User) => (
					<div className="flex items-center gap-1 pr-2">
						{user.status === "pending" && (
							<Button
								type="button"
								aria-label={`Active ${user.username}`}
								title={`Active ${user.username}`}
								variant="ghost"
								size="icon"
								className="text-emerald-500 hover:bg-emerald-50 hover:text-emerald-600"
								onClick={async () => {
									await userService.updateUserStatus(user._id, {
										status: "active",
									});
								}}
							>
								<ShieldCheck className="size-5" />
							</Button>
						)}
						{user.status === "active" && (
							<Button
								type="button"
								aria-label={`Suspended ${user.username}`}
								title={`Suspended ${user.username}`}
								variant="ghost"
								size="icon"
								className="text-rose-500 hover:bg-rose-50 hover:text-rose-600"
								onClick={async () => {
									await userService.updateUserStatus(user._id, {
										status: "suspended",
									});
								}}
							>
								<Ban className="size-5" />
							</Button>
						)}
						{user.status === "suspended" && (
							<Button
								type="button"
								aria-label={`Reactivate ${user.username}`}
								title={`Reactivate ${user.username}`}
								variant="ghost"
								size="icon"
								className="text-emerald-500 hover:bg-emerald-50 hover:text-emerald-600"
								onClick={async () => {
									await userService.updateUserStatus(user._id, {
										status: "active",
									});
								}}
							>
								<ShieldCheck className="size-5" />
							</Button>
						)}
						{user.status === "deleted" && (
							<Button
								type="button"
								aria-label={`Undelete ${user.username}`}
								title={`Undelete ${user.username}`}
								variant="ghost"
								size="icon"
								className="text-slate-500 hover:bg-slate-50 hover:text-slate-600"
								onClick={async () => {
									await userService.updateUserStatus(user._id, {
										status: "active",
									});
								}}
							>
								<TrashOff className="size-5" />
							</Button>
						)}
						<Button
							type="button"
							aria-label={`Delete ${user.username}`}
							title={`Delete ${user.username}`}
							variant="ghost"
							size="icon"
							className="text-slate-500 hover:bg-slate-50 hover:text-slate-600"
						>
							<Trash className="size-5" />
						</Button>
					</div>
				),
			},
		],
		data: users?.data!,
		onRowDoubleClick: (user: User) =>
			navigate("/dashboard/users/update", { state: user._id }),
	};

	const tablePaginationProps: TablePaginationProps = {
		currentPage: page,
		totalPages: users?.totalPages!,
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

export default ReadUserPage;
