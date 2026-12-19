import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import { env } from "@/config/env";
import type { RootState } from "@/stores/store";
import { LayoutDashboard, Package, Tag, UserRound } from "lucide-react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

function DashboardSidebar() {
	const navigation = [
		{ icon: LayoutDashboard, label: "overview" },
		{ icon: UserRound, label: "users" },
		{ icon: Package, label: "products" },
		{ icon: Tag, label: "orders" },
	];

	const { pathname } = useLocation();
	const navigate = useNavigate();
	const user = useSelector((state: RootState) => state.userReducer.user);

	return (
		<Sidebar className="bg-white w-fit" aria-label="Dashboard navigation">
			<SidebarHeader className="pl-4 font-medium text-lg">
				Dashboard
			</SidebarHeader>
			<SidebarContent>
				<SidebarGroup>
					<SidebarMenu>
						{navigation.map(({ icon: Icon, label }) => {
							const isActive = pathname === `/dashboard/${label}`;
							return (
								<SidebarMenuItem
									key={label}
									onClick={() => navigate(`/dashboard/${label}`)}
								>
									<SidebarMenuButton isActive={isActive} tooltip={label}>
										<Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
										<span>{label}</span>
									</SidebarMenuButton>
								</SidebarMenuItem>
							);
						})}
					</SidebarMenu>
				</SidebarGroup>
			</SidebarContent>
			<SidebarFooter className="cursor-pointer">
				<div className="flex items-center gap-3 rounded-xl px-2 py-2">
					<span className="grid size-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-blue-100 to-indigo-100 text-xs font-semibold text-blue-700">
						{user.avatar ? (
							<img
								src={`${env.apiUrl}${user.avatar}`}
								alt={user.username}
								className="size-full aspect-square rounded-full object-cover"
							/>
						) : (
							<div className="flex size-full items-center justify-center rounded-full text-sm font-bold">
								{user.username?.charAt(0).toUpperCase()}
							</div>
						)}
					</span>
					<div className="min-w-0">
						<p className="truncate text-xs font-semibold text-slate-800">
							{user.username}
						</p>
					</div>
				</div>
			</SidebarFooter>
		</Sidebar>
	);
}

export default DashboardSidebar;
