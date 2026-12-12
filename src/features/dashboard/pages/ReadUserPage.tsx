import { useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	ArrowUpDown,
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

type UserStatus = "Active" | "Invited" | "Suspended";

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

const users: User[] = [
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
		status: "Invited",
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
		status: "Invited",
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
	Invited: "bg-amber-50 text-amber-600",
	Suspended: "bg-slate-100 text-slate-500",
};

const tableActions = [
	{ ariaLabel: "Add user", icon: Plus, iconSize: 16 },
	{ ariaLabel: "Filter users", icon: SlidersHorizontal },
	{ ariaLabel: "Sort users", icon: ArrowUpDown },
];

const userColumns: TableColumn<User>[] = [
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
		render: () => (
			<Button
				type="button"
				aria-label="More user options"
				variant="ghost"
				size="icon"
				className="size-7 text-slate-400"
			>
				<MoreHorizontal size={16} />
			</Button>
		),
	},
];

const pageSize = 5;

function ReadUserPage() {
	const [search, setSearch] = useState("");
	const [currentPage, setCurrentPage] = useState(1);
	const filteredUsers = users.filter((user) =>
		`${user.id} ${user.name} ${user.email} ${user.role} ${user.status}`
			.toLowerCase()
			.includes(search.toLowerCase()),
	);
	const pageCount = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
	const visibleUsers = filteredUsers.slice(
		(currentPage - 1) * pageSize,
		currentPage * pageSize,
	);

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
					<TableList
						columns={userColumns}
						data={visibleUsers}
						getRowKey={(user) => user.id}
						minWidth="min-w-170"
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
