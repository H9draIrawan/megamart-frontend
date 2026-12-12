import {
	Bar,
	BarChart,
	CartesianGrid,
	Cell,
	Pie,
	PieChart,
	XAxis,
	YAxis,
} from "recharts";
import {
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
	type ChartConfig,
} from "@/components/ui/chart";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

const orderStatuses = [
	{ name: "Completed", value: 67.6, color: "#222222" },
	{ name: "In Progress", value: 26.4, color: "#a9e8b6" },
	{ name: "Behind", value: 6, color: "#8d9aff" },
];

const tasks = [
	{
		title: "Coffee detail page",
		assignees: [{ initials: "JD", color: "bg-slate-700" }],
		time: "3hr 20min",
		status: "In Progress",
	},
	{
		title: "Drinking bottle graphics",
		assignees: [
			{ initials: "MC", color: "bg-fuchsia-600" },
			{ initials: "AR", color: "bg-amber-700" },
		],
		time: "12hr 21min",
		status: "Complete",
	},
	{
		title: "App design and development",
		assignees: [
			{ initials: "SK", color: "bg-rose-700" },
			{ initials: "LM", color: "bg-sky-700" },
			{ initials: "TW", color: "bg-slate-600" },
			{ initials: "+3", color: "bg-slate-200 text-slate-600" },
		],
		time: "78hr 5min",
		status: "Pending",
	},
	{
		title: "Poster illustration design",
		assignees: [
			{ initials: "JL", color: "bg-amber-800" },
			{ initials: "RB", color: "bg-slate-800" },
		],
		time: "26hr 58min",
		status: "Approved",
	},
	{
		title: "App UI design",
		assignees: [{ initials: "MP", color: "bg-orange-800" }],
		time: "17hr 22min",
		status: "Rejected",
	},
];

const statusColors: Record<string, string> = {
	"In Progress": "#8d9aff",
	Complete: "#91dec9",
	Pending: "#9bdcff",
	Approved: "#ffd75e",
	Rejected: "#a3a3a3",
};

const tasksByMonth = [
	{ month: "Jan", tasks: 23_500_000 },
	{ month: "Feb", tasks: 27_000_000 },
	{ month: "Mar", tasks: 24_500_000 },
	{ month: "Apr", tasks: 29_000_000 },
	{ month: "May", tasks: 22_000_000 },
	{ month: "Jun", tasks: 27_000_000 },
	{ month: "Jul", tasks: 23_500_000 },
	{ month: "Aug", tasks: 17_256_598 },
	{ month: "Sep", tasks: 24_500_000 },
	{ month: "Oct", tasks: 11_000_000 },
	{ month: "Nov", tasks: 22_000_000 },
	{ month: "Dec", tasks: 27_000_000 },
];

const statusChartConfig = Object.fromEntries(
	orderStatuses.map(({ name, color }) => [name, { label: name, color }]),
) satisfies ChartConfig;

const taskChartConfig = {
	tasks: { label: "Tasks", color: "#a7c7da" },
} satisfies ChartConfig;

const axisProps = {
	tickLine: false,
	axisLine: false,
	tick: { fill: "#a3a3a3", fontSize: 9 },
};

function OrderTasks() {
	return (
		<section
			aria-label="Order and task overview"
			className="grid grid-cols-1 gap-3 lg:grid-cols-12"
		>
			<div className="rounded-[13px] bg-[#f5f7f8] p-4 lg:col-span-3">
				<h2 className="mb-1 text-[10px] font-semibold text-[#252525]">
					Order Status
				</h2>
				<ChartContainer
					config={statusChartConfig}
					className="mx-auto aspect-square h-28 w-36 max-w-full"
					initialDimension={{ width: 144, height: 144 }}
				>
					<PieChart accessibilityLayer>
						<ChartTooltip
							cursor={false}
							content={<ChartTooltipContent nameKey="name" indicator="dot" />}
						/>
						<Pie
							data={orderStatuses}
							dataKey="value"
							nameKey="name"
							innerRadius="57%"
							outerRadius="82%"
							startAngle={90}
							endAngle={-270}
							paddingAngle={3}
							stroke="none"
						>
							{orderStatuses.map((status) => (
								<Cell key={status.name} fill={status.color} />
							))}
						</Pie>
					</PieChart>
				</ChartContainer>
				<ul className="mt-1 space-y-2 text-[9px]">
					{orderStatuses.map((status) => (
						<li
							key={status.name}
							className="flex items-center justify-between gap-2"
						>
							<span className="flex items-center gap-1.5 text-[#4b4b4b]">
								<i
									className="size-1.5 rounded-full"
									style={{ backgroundColor: status.color }}
								/>
								{status.name}
							</span>
							<span className="text-[#333]">{status.value}%</span>
						</li>
					))}
				</ul>
			</div>

			<div className="min-w-0 rounded-[13px] bg-[#f5f7f8] p-4 lg:col-span-9">
				<h2 className="mb-2 text-[10px] font-semibold text-[#252525]">Tasks</h2>
				<Table className="w-full table-fixed text-[8px] sm:text-[9px]">
					<TableHeader>
						<TableRow className="border-b border-[#d9dfe2] hover:bg-transparent">
							<TableHead className="h-6 w-[39%] px-0 pb-1 text-[8px] font-normal text-[#a3a3a3] sm:text-[9px]">
								Title
							</TableHead>
							<TableHead className="h-6 w-[20%] px-1 pb-1 text-[8px] font-normal text-[#a3a3a3] sm:text-[9px]">
								Assigned to
							</TableHead>
							<TableHead className="h-6 w-[20%] px-1 pb-1 text-[8px] font-normal text-[#a3a3a3] sm:text-[9px]">
								Time Spend
							</TableHead>
							<TableHead className="h-6 w-[21%] px-1 pb-1 text-[8px] font-normal text-[#a3a3a3] sm:text-[9px]">
								Status
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{tasks.map((task) => (
							<TableRow
								key={task.title}
								className="h-7 border-0 hover:bg-transparent"
							>
								<TableCell className="overflow-hidden text-ellipsis whitespace-nowrap px-0 py-1 text-[#333]">
									{task.title}
								</TableCell>
								<TableCell className="px-1 py-1">
									<div className="flex -space-x-1">
										{task.assignees.map((assignee, index) => (
											<span
												key={`${task.title}-${assignee.initials}`}
												aria-label={assignee.initials}
												className={`grid size-4 shrink-0 place-items-center rounded-full border border-[#f5f7f8] text-[6px] font-semibold text-white ${assignee.color}`}
												style={{ zIndex: task.assignees.length - index }}
											>
												{assignee.initials}
											</span>
										))}
									</div>
								</TableCell>
								<TableCell className="whitespace-nowrap px-1 py-1 text-[#333]">
									{task.time}
								</TableCell>
								<TableCell className="px-1 py-1">
									<span
										className="flex items-center gap-1 whitespace-nowrap"
										style={{ color: statusColors[task.status] }}
									>
										<i
											className="size-1 rounded-full"
											style={{ backgroundColor: statusColors[task.status] }}
										/>
										{task.status}
									</span>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>

			<div className="rounded-[13px] bg-[#f5f7f8] p-4 lg:col-span-12">
				<h2 className="mb-1 text-[10px] font-semibold text-[#252525]">
					Tasks Overview
				</h2>
				<ChartContainer
					config={taskChartConfig}
					className="aspect-auto h-40 w-full sm:h-44"
					initialDimension={{ width: 900, height: 190 }}
				>
					<BarChart
						data={tasksByMonth}
						margin={{ top: 4, right: 4, bottom: 0, left: -18 }}
						accessibilityLayer
					>
						<CartesianGrid vertical={false} stroke="#e9edef" />
						<XAxis dataKey="month" tickMargin={8} {...axisProps} />
						<YAxis
							domain={[0, 30000000]}
							ticks={[0, 10000000, 20000000, 30000000]}
							tickFormatter={(value: number) =>
								value === 0 ? "0" : `${value / 1000000}M`
							}
							width={36}
							{...axisProps}
						/>
						<ChartTooltip
							cursor={false}
							content={
								<ChartTooltipContent
									formatter={(value) => Number(value).toLocaleString("en-US")}
								/>
							}
						/>
						<Bar dataKey="tasks" radius={[4, 4, 0, 0]} barSize={18}>
							{tasksByMonth.map((month) => (
								<Cell
									key={month.month}
									fill={month.month === "Aug" ? "#252525" : "#a7c7da"}
								/>
							))}
						</Bar>
					</BarChart>
				</ChartContainer>
			</div>
		</section>
	);
}

export default OrderTasks;
