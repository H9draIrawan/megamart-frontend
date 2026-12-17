import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import type { User, UserFilter } from "@/types/user";
import {
	ArrowUpDown,
	Plus,
	ShieldCheck,
	SlidersHorizontal,
	UserRound,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import TableSection from "../components/TableSection";

const initialUsers: User[] = [
	{
		_id: "USR-2001",
		username: "Natali Craig",
		email: "natali.craig@example.com",
		role: "Admin",
		status: "Active",
	},
	{
		_id: "USR-2002",
		username: "Kate Morrison",
		email: "kate.morrison@example.com",
		role: "Customer",
		status: "Active",
	},
	{
		_id: "USR-2003",
		username: "Drew Cano",
		email: "drew.cano@example.com",
		role: "Viewer",
		status: "Pending",
	},
	{
		_id: "USR-2004",
		username: "Orlando Diggs",
		email: "orlando.diggs@example.com",
		role: "Editor",
		status: "Active",
	},
	{
		_id: "USR-2005",
		username: "Andi Lane",
		email: "andi.lane@example.com",
		role: "Viewer",
		status: "Suspended",
	},
	{
		_id: "USR-2006",
		username: "Mina Patel",
		email: "mina.patel@example.com",
		role: "Editor",
		status: "Active",
	},
	{
		_id: "USR-2007",
		username: "Rafael Costa",
		email: "rafael.costa@example.com",
		role: "Viewer",
		status: "Pending",
	},
	{
		_id: "USR-2008",
		username: "Jules Turner",
		email: "jules.turner@example.com",
		role: "Admin",
		status: "Active",
	},
];

const columns = [
	{
		header: (
			<Checkbox aria-label="Select all users" className="size-3.5 rounded-sm" />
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
];

function ReadUserPage() {
	const navigate = useNavigate();
	const [open, setOpen] = useState(false);
	const [users] = useState(initialUsers);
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
		toolbarFilter: {
			open: open,
			fields: fields,
			onFilterChange: onFilterChange,
			onFilterReset: onFilterReset,
		},
	};

	const tableListProps = {
		columns: columns,
		data: users,
		onRowDoubleClick: (user: User) =>
			navigate("/dashboard/users/update", { state: user._id }),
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
				/>
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default ReadUserPage;
