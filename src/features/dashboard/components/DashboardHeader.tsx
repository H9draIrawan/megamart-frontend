import { SidebarTrigger } from "@/components/ui/sidebar";

function DashboardHeader() {
	return (
		<header className="flex h-7 items-center gap-2 text-[9px] text-[#8c8c8c] sm:gap-5">
			<SidebarTrigger className="size-7 shrink-0" />
			<span>
				Dashboards&nbsp;&nbsp; / &nbsp;&nbsp;
				<strong className="font-medium text-[#222]">Overview</strong>
			</span>
		</header>
	);
}

export default DashboardHeader;
