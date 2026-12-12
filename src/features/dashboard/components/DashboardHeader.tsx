import { SidebarTrigger } from "@/components/ui/sidebar";
import { useLocation } from "react-router-dom";

function DashboardHeader() {
	const { pathname } = useLocation();
	const currentPath = pathname
		.split("/")
		.filter(Boolean)
		.at(-1)
		?.split(/[-_]/)
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(" ");

	return (
		<header className="flex h-7 items-center gap-2 text-[9px] text-[#8c8c8c] sm:gap-5">
			<SidebarTrigger className="size-7 shrink-0" />
			<span>
				Dashboards&nbsp;&nbsp; / &nbsp;&nbsp;
				<strong className="font-medium text-[#222]">{currentPath}</strong>
			</span>
		</header>
	);
}

export default DashboardHeader;
