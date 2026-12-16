import { Fragment } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { authService } from "@/services/authService";
import { useDispatch } from "react-redux";
import { resetUser } from "@/stores/userSlice";

function DashboardHeader() {
	const dispatch = useDispatch();
	const { pathname } = useLocation();
	const segments = pathname.split("/").filter(Boolean);
	const dashboardSegments =
		segments[0] === "dashboard" ? segments.slice(1) : segments;

	const handleLogout = async () => {
		await authService.logout();
		dispatch(resetUser());
	};

	return (
		<header className="flex h-7 items-center gap-2 text-sm text-gray-600 sm:gap-5">
			<SidebarTrigger className="size-7 shrink-0" />
			<Breadcrumb>
				<BreadcrumbList className="gap-2 text-sm text-gray-600">
					<BreadcrumbItem>
						<BreadcrumbLink
							render={<Link to={"/dashboard/overview"} />}
							className="text-gray-600"
						>
							Dashboards
						</BreadcrumbLink>
					</BreadcrumbItem>
					{dashboardSegments.map((segment, index) => {
						const label = decodeURIComponent(segment)
							.replace(/[-_]/g, " ")
							.replace(/\b\w/g, (letter) => letter.toUpperCase());
						const path = `/dashboard/${dashboardSegments
							.slice(0, index + 1)
							.join("/")}`;
						const isCurrent = index === dashboardSegments.length - 1;

						return (
							<Fragment key={path}>
								<BreadcrumbSeparator className="text-gray-300">
									/
								</BreadcrumbSeparator>
								<BreadcrumbItem>
									{isCurrent ? (
										<BreadcrumbPage className="font-medium text-gray-900">
											{label}
										</BreadcrumbPage>
									) : (
										<BreadcrumbLink render={<Link to={path} />}>
											{label}
										</BreadcrumbLink>
									)}
								</BreadcrumbItem>
							</Fragment>
						);
					})}
				</BreadcrumbList>
			</Breadcrumb>
			<Button
				variant="ghost"
				className="ml-auto h-auto rounded-full px-2 text-sm text-gray-600 hover:bg-slate-50 sm:px-3"
				onClick={handleLogout}
			>
				<LogOut className="text-sky-500" />
				<span className="hidden sm:inline">Logout</span>
			</Button>
		</header>
	);
}

export default DashboardHeader;
