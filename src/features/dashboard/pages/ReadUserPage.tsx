import { useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	ArrowUpDown,
	MoreHorizontal,
	Plus,
	SlidersHorizontal,
	Trash2,
} from "lucide-react";
import type { TableColumn } from "../components/TableList";
import TableList from "../components/TableList";
import TablePagination from "../components/TablePagination";
import TableSection from "../components/TableSection";
import TableToolbar from "../components/TableToolbar";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import { useNavigate } from "react-router-dom";

type UserStatus = "Active" | "Pending" | "Suspended" | "Deleted";

interface User {
	id: string;
	name: string;
	email: string;
	role: string;
	joined: string;
	status: UserStatus;
	avatar: string;
	color: string;
}

const initialUsers: User[] = [
	{
		id: "USR-2001",
		name: "Natali Craig",
		email: "natali.craig@example.com",
		role: "Admin",
		joined: "Jan 12, 2025",
		status: "Active",
		avatar: "NC",
		color: "bg-slate-700",
	},
	{
		id: "USR-2002",
		name: "Kate Morrison",
		email: "kate.morrison@example.com",
		role: "Editor",
		joined: "Feb 03, 2025",
		status: "Active",
		avatar: "KM",
		color: "bg-sky-700",
	},
	{
		id: "USR-2003",
		name: "Drew Cano",
		email: "drew.cano@example.com",
		role: "Viewer",
		joined: "Feb 18, 2025",
		status: "Pending",
		avatar: "DC",
		color: "bg-red-700",
	},
	{
		id: "USR-2004",
		name: "Orlando Diggs",
		email: "orlando.diggs@example.com",
		role: "Editor",
		joined: "Mar 01, 2025",
		status: "Active",
		avatar: "OD",
		color: "bg-amber-700",
	},
	{
		id: "USR-2005",
		name: "Andi Lane",
		email: "andi.lane@example.com",
		role: "Viewer",
		joined: "Mar 14, 2025",
		status: "Suspended",
		avatar: "AL",
		color: "bg-rose-700",
	},
	{
		id: "USR-2006",
		name: "Mina Patel",
		email: "mina.patel@example.com",
		role: "Editor",
		joined: "Apr 02, 2025",
		status: "Active",
		avatar: "MP",
		color: "bg-violet-700",
	},
	{
		id: "USR-2007",
		name: "Rafael Costa",
		email: "rafael.costa@example.com",
		role: "Viewer",
		joined: "Apr 19, 2025",
		status: "Pending",
		avatar: "RC",
		color: "bg-teal-700",
	},
	{
		id: "USR-2008",
		name: "Jules Turner",
		email: "jules.turner@example.com",
		role: "Admin",
		joined: "May 08, 2025",
		status: "Active",
		avatar: "JT",
		color: "bg-indigo-700",
	},
];

const statusStyles: Record<UserStatus, string> = {
	Active: "bg-emerald-50 text-emerald-600",
	Pending: "bg-amber-50 text-amber-600",
	Suspended: "bg-slate-100 text-slate-500",
	Deleted: "bg-rose-50 text-rose-600",
};

const createUserColumns = (
	onDelete: (user: User) => void,
): TableColumn<User>[] => [
	{
		key: "select",
		header: (
			<Checkbox aria-label="Select all users" className="size-3.5 rounded-sm" />
		),
		headerClassName: "w-12 px-5",
		cellClassName: "px-5",
		render: (user) => (
			<Checkbox
				aria-label={`Select ${user.name}`}
				className="size-3.5 rounded-sm"
			/>
		),
	},
	{
		key: "user",
		header: "User",
		headerClassName: "w-[30%]",
		render: (user) => (
			<div className="flex items-center gap-2.5">
				<span
					className={`grid size-8 shrink-0 place-items-center rounded-full text-[9px] font-semibold text-white ${user.color}`}
				>
					{user.avatar}
				</span>
				<span className="min-w-0">
					<span className="block font-medium">{user.name}</span>
					<span className="block text-slate-500">{user.email}</span>
				</span>
			</div>
		),
	},
	{
		key: "role",
		header: "Role",
		headerClassName: "w-[16%]",
		render: (user) => user.role,
	},
	{
		key: "joined",
		header: "Date joined",
		headerClassName: "w-[20%]",
		render: (user) => user.joined,
	},
	{
		key: "status",
		header: "Status",
		headerClassName: "w-[18%]",
		render: (user) => (
			<span
				className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${statusStyles[user.status]}`}
			>
				<span className="size-1.5 rounded-full bg-current" />
				{user.status}
			</span>
		),
	},
	{
		key: "actions",
		header: "",
		headerClassName: "w-9",
		render: (user) => (
			<div className="flex items-center justify-end gap-1 pr-2">
				{(user.status === "Pending" ||
					user.status === "Suspended" ||
					user.status === "Deleted") && (
					<Button
						type="button"
						aria-label={`Delete ${user.name}`}
						title={`Delete ${user.name}`}
						variant="ghost"
						size="icon"
						className="size-7 text-rose-500 hover:bg-rose-50 hover:text-rose-600"
						onClick={() => onDelete(user)}
					>
						<Trash2 size={15} />
					</Button>
				)}
				<Button
					type="button"
					aria-label="More user options"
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

function ReadUserPage() {
	const navigate = useNavigate();
	const [users, setUsers] = useState(initialUsers);
	const [search, setSearch] = useState("");
	const [currentPage, setCurrentPage] = useState(1);
	const [sortDirection, setSortDirection] = useState<"asc" | "desc" | null>(
		null,
	);
	const [isFilterOpen, setIsFilterOpen] = useState(false);
	const [roleFilter, setRoleFilter] = useState("All");
	const [statusFilter, setStatusFilter] = useState("All");
	const filteredUsers = users
		.filter((user) =>
			`${user.id} ${user.name} ${user.email} ${user.role} ${user.status}`
				.toLowerCase()
				.includes(search.toLowerCase()),
		)
		.filter((user) => roleFilter === "All" || user.role === roleFilter)
		.filter((user) => statusFilter === "All" || user.status === statusFilter)
		.sort((a, b) => {
			if (!sortDirection) return 0;
			const comparison = a.name.localeCompare(b.name);
			return sortDirection === "asc" ? comparison : -comparison;
		});
	const pageCount = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
	const visibleUsers = filteredUsers.slice(
		(currentPage - 1) * pageSize,
		currentPage * pageSize,
	);
	const userColumns = createUserColumns((userToDelete) => {
		const remainingCount = filteredUsers.filter(
			(user) => user.id !== userToDelete.id,
		).length;
		setUsers((currentUsers) =>
			currentUsers.filter((user) => user.id !== userToDelete.id),
		);
		setCurrentPage((page) =>
			Math.min(page, Math.max(1, Math.ceil(remainingCount / pageSize))),
		);
	});

	const tableActions = [
		{
			ariaLabel: "Add user",
			icon: Plus,
			iconSize: 16,
			onClick: () => navigate("/dashboard/users/create", { replace: true }),
		},
		{
			ariaLabel: isFilterOpen ? "Close user filters" : "Filter users",
			icon: SlidersHorizontal,
			iconSize: 16,
			onClick: () => setIsFilterOpen((open) => !open),
		},
		{
			ariaLabel:
				sortDirection === "asc"
					? "Sort users descending"
					: "Sort users ascending",
			icon: ArrowUpDown,
			onClick: () => {
				setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
				setCurrentPage(1);
			},
		},
	];

	return (
		<SidebarProvider className="min-h-screen bg-[#f5f5f5]">
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<TableSection title="User List">
					<TableToolbar
						actions={tableActions}
						searchPlaceholder="Search users"
						onSearchChange={(value) => {
							setSearch(value);
							setCurrentPage(1);
						}}
					/>
					{isFilterOpen && (
						<div className="flex flex-wrap items-end gap-3 border-b border-slate-200 px-5 py-3">
							<label className="flex min-w-32 flex-col gap-1.5">
								<span className="font-medium text-slate-600">Role</span>
								<select
									value={roleFilter}
									onChange={(event) => {
										setRoleFilter(event.target.value);
										setCurrentPage(1);
									}}
									className="h-8 rounded-md border border-slate-200 bg-white px-2 outline-none focus:border-slate-400"
								>
									<option>All</option>
									<option>Admin</option>
									<option>Editor</option>
									<option>Viewer</option>
								</select>
							</label>
							<label className="flex min-w-36 flex-col gap-1.5">
								<span className="font-medium text-slate-600">Status</span>
								<select
									value={statusFilter}
									onChange={(event) => {
										setStatusFilter(event.target.value);
										setCurrentPage(1);
									}}
									className="h-8 rounded-md border border-slate-200 bg-white px-2 outline-none focus:border-slate-400"
								>
									<option>All</option>
									<option>Active</option>
									<option>Pending</option>
									<option>Suspended</option>
									<option>Deleted</option>
								</select>
							</label>
							<Button
								type="button"
								variant="outline"
								className="h-8"
								onClick={() => {
									setRoleFilter("All");
									setStatusFilter("All");
									setCurrentPage(1);
								}}
							>
								Reset
							</Button>
						</div>
					)}
					<TableList
						columns={userColumns}
						data={visibleUsers}
						getRowKey={(user) => user.id}
						minWidth="min-w-170"
						onRowDoubleClick={(user) =>
							navigate("/dashboard/users/update", { state: user.id })
						}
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

export default ReadUserPage;
