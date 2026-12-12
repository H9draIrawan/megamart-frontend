import {
	LayoutDashboard,
	Package,
	ShoppingBag,
	UsersRound,
} from "lucide-react";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useLocation, useNavigate } from "react-router-dom";

function DashboardSidebar() {
	const navigation = [
		{ icon: LayoutDashboard, label: "overview" },
		{ icon: UsersRound, label: "users" },
		{ icon: Package, label: "products" },
		{ icon: ShoppingBag, label: "orders" },
	];

	const { pathname } = useLocation();
	const navigate = useNavigate();

	return (
		<Sidebar className="bg-white" aria-label="Dashboard navigation">
			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupLabel>Dashboard</SidebarGroupLabel>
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
			<SidebarFooter>
				<div className="flex items-center gap-3 rounded-xl px-2 py-2">
					<span className="grid size-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-blue-100 to-indigo-100 text-xs font-semibold text-blue-700">
						B
					</span>
					<div className="min-w-0">
						<p className="truncate text-xs font-semibold text-slate-800">
							Byewind
						</p>
					</div>
				</div>
			</SidebarFooter>
		</Sidebar>
	);
}

export default DashboardSidebar;
