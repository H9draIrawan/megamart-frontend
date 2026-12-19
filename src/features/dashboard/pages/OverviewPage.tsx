import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import MetricSection from "../components/MetricSection";
import OrderTasks from "../components/OrderTasks";
import TrafficAnalytics from "../components/TrafficAnalytics";
import type { CSSProperties } from "react";

const metrics = [
	{ label: "Views", value: "7,265", change: "+11.01%", blue: true },
	{ label: "Visits", value: "3,671", change: "-0.03%", blue: false },
	{ label: "New Users", value: "256", change: "+15.03%", blue: true },
	{ label: "Active Users", value: "2,318", change: "+6.08%", blue: false },
];

function OverviewPage() {
	return (
		<SidebarProvider
			className="min-h-screen bg-[#f5f5f5]"
			style={{ "--sidebar-width": "10rem" } as CSSProperties}
		>
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<MetricSection metrics={metrics} />
				<TrafficAnalytics />
				<OrderTasks />
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default OverviewPage;
