import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import MetricSection from "../components/MetricSection";
import OrderTable from "../components/OrderTable";
import ProductTrafficChart from "../components/ProductTrafficChart";
import UserActivityChart from "../components/UserActivityChart";

const metrics = [
	{ label: "Views", value: "7,265", change: "+11.01%", blue: true },
	{ label: "Visits", value: "3,671", change: "-0.03%", blue: false },
	{ label: "New Users", value: "256", change: "+15.03%", blue: true },
	{ label: "Active Users", value: "2,318", change: "+6.08%", blue: false },
];

const projects = [
	{
		name: "Býewind",
		date: "Jun 24, 2022",
		amount: "$942.00",
		status: "In Progress",
		avatar: "👨🏻",
	},
	{
		name: "Natalia Craig",
		date: "Mar 10, 2022",
		amount: "$881.00",
		status: "Complete",
		avatar: "👩🏻",
	},
	{
		name: "Drew Cano",
		date: "Nov 10, 2022",
		amount: "$409.00",
		status: "Pending",
		avatar: "👨🏽",
	},
	{
		name: "Orlando Diggs",
		date: "Dec 20, 2022",
		amount: "$953.00",
		status: "Approved",
		avatar: "👨🏿",
	},
	{
		name: "Andi Lane",
		date: "Jul 25, 2022",
		amount: "$707.00",
		status: "Rejected",
		avatar: "👩🏽",
	},
];

function OverviewPage() {
	return (
		<SidebarProvider className="min-h-screen bg-[#f5f5f5]">
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<MetricSection metrics={metrics} />
				<UserActivityChart />
				<ProductTrafficChart />
				<OrderTable orders={projects} />
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default OverviewPage;
