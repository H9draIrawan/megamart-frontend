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
import { useLocation } from "react-router-dom";

function DashboardHeader() {
	const { pathname } = useLocation();
	const segments = pathname.split("/").filter(Boolean);
	const dashboardSegments = segments[0] === "dashboard" ? segments.slice(1) : segments;

	return (
		<header className="flex h-7 items-center gap-2 text-[9px] text-[#8c8c8c] sm:gap-5">
			<SidebarTrigger className="size-7 shrink-0" />
			<Breadcrumb>
				<BreadcrumbList className="gap-2 text-[9px] text-[#8c8c8c]">
					<BreadcrumbItem>
						<BreadcrumbLink
							href="/dashboard/overview"
							className="text-[#8c8c8c]"
						>
							Dashboards
						</BreadcrumbLink>
					</BreadcrumbItem>
					{dashboardSegments.map((segment, index) => {
						const label = decodeURIComponent(segment)
							.replace(/[-_]/g, " ")
							.replace(/\b\w/g, (letter) => letter.toUpperCase());
						const href = `/dashboard/${dashboardSegments
							.slice(0, index + 1)
							.join("/")}`;
						const isCurrent = index === dashboardSegments.length - 1;

						return (
							<Fragment key={href}>
								<BreadcrumbSeparator className="text-[#8c8c8c]">
									/
								</BreadcrumbSeparator>
								<BreadcrumbItem>
									{isCurrent ? (
										<BreadcrumbPage className="font-medium text-[#222]">
											{label}
										</BreadcrumbPage>
									) : (
										<BreadcrumbLink
											href={href}
											className="text-[#8c8c8c]"
										>
											{label}
										</BreadcrumbLink>
									)}
								</BreadcrumbItem>
							</Fragment>
						);
					})}
				</BreadcrumbList>
			</Breadcrumb>
		</header>
	);
}

export default DashboardHeader;
