import {
	Bar,
	BarChart,
	CartesianGrid,
	Cell,
	Line,
	LineChart,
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

const userTraffic = [
	{ month: "Jan", thisYear: 9000, lastYear: 1000 },
	{ month: "Feb", thisYear: 4500, lastYear: 9000 },
	{ month: "Mar", thisYear: 10500, lastYear: 17000 },
	{ month: "Apr", thisYear: 21000, lastYear: 3000 },
	{ month: "May", thisYear: 23500, lastYear: 11000 },
	{ month: "Jun", thisYear: 17500, lastYear: 19000 },
	{ month: "Jul", thisYear: 20000, lastYear: 28000 },
];

const devices = [
	{ name: "Linux", users: 14000, color: "#8998ff" },
	{ name: "Mac", users: 27000, color: "#a9e7b5" },
	{ name: "iOS", users: 18500, color: "#222222" },
	{ name: "Windows", users: 31000, color: "#a7e1fb" },
	{ name: "Android", users: 10000, color: "#a4c4d7" },
	{ name: "Other", users: 22500, color: "#91dcc4" },
];

const locations = [
	{ name: "United States", value: 52.1, color: "#292929" },
	{ name: "Canada", value: 22.8, color: "#9bdcff" },
	{ name: "Mexico", value: 13.9, color: "#91dec9" },
	{ name: "Other", value: 11.2, color: "#a4c4d7" },
];

const userChartConfig = {
	thisYear: { label: "This year", color: "#252525" },
	lastYear: { label: "Last year", color: "#a7d7f4" },
} satisfies ChartConfig;

const deviceChartConfig = {
	users: { label: "Users", color: "#a7d7f4" },
} satisfies ChartConfig;

const locationChartConfig = Object.fromEntries(
	locations.map(({ name, color }) => [name, { label: name, color }]),
) satisfies ChartConfig;

const websites = [
	{ name: "Google", thisYear: 38, lastYear: 74 },
	{ name: "YouTube", thisYear: 54, lastYear: 81 },
	{ name: "Instagram", thisYear: 30, lastYear: 58 },
	{ name: "Pinterest", thisYear: 64, lastYear: 91 },
	{ name: "Facebook", thisYear: 37, lastYear: 62 },
	{ name: "Twitter", thisYear: 46, lastYear: 70 },
];

const axisProps = {
	tickLine: false,
	axisLine: false,
	tick: { fill: "#a3a3a3", fontSize: 9 },
};

function TrafficAnalytics() {
	return (
		<section
			aria-label="Traffic analytics"
			className="grid grid-cols-1 gap-3 lg:grid-cols-6"
		>
			<div className="rounded-[13px] bg-[#f5f7f8] p-4 lg:col-span-4">
				<div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] sm:text-[10px]">
					<span className="font-semibold text-[#252525]">Total Users</span>
					<span className="text-[#a3a3a3]">Total Projects</span>
					<span className="text-[#a3a3a3]">Operating Status</span>
					<span className="hidden h-3 border-l border-[#d6dadd] sm:inline-block" />
					<span className="ml-auto flex items-center gap-1 text-[#333]">
						<i className="size-1 rounded-full bg-[#252525]" />
						This year
					</span>
					<span className="flex items-center gap-1 text-[#555]">
						<i className="size-1 rounded-full bg-[#a7d7f4]" />
						Last year
					</span>
				</div>
				<ChartContainer
					config={userChartConfig}
					className="aspect-auto h-40 w-full sm:h-44"
					initialDimension={{ width: 580, height: 190 }}
				>
					<LineChart
						data={userTraffic}
						margin={{ top: 4, right: 4, bottom: 0, left: -18 }}
						accessibilityLayer
					>
						<CartesianGrid vertical={false} stroke="#e9edef" />
						<XAxis dataKey="month" tickMargin={8} {...axisProps} />
						<YAxis
							domain={[0, 30000]}
							ticks={[0, 10000, 20000, 30000]}
							tickFormatter={(value: number) =>
								value === 0 ? "0" : `${value / 1000}K`
							}
							width={36}
							{...axisProps}
						/>
						<ChartTooltip
							cursor={false}
							content={<ChartTooltipContent indicator="line" />}
						/>
						<Line
							type="monotone"
							dataKey="thisYear"
							stroke="var(--color-thisYear)"
							strokeWidth={1}
							dot={false}
							activeDot={{ r: 3 }}
						/>
						<Line
							type="monotone"
							dataKey="lastYear"
							stroke="var(--color-lastYear)"
							strokeWidth={1.2}
							strokeDasharray="2 3"
							dot={false}
							activeDot={{ r: 3 }}
						/>
					</LineChart>
				</ChartContainer>
			</div>

			<div className="rounded-[13px] bg-[#f5f7f8] p-4 lg:col-span-2">
				<h2 className="mb-3 text-[10px] font-semibold text-[#252525]">
					Traffic by Website
				</h2>
				<ul className="space-y-2.5">
					{websites.map((website) => (
						<li
							key={website.name}
							className="flex items-center justify-between gap-2 text-[9px]"
						>
							<span className="text-[#4b4b4b]">{website.name}</span>
							<span
								aria-label={`${website.name} traffic comparison`}
								className="flex w-14 items-center gap-1"
							>
								<i
									className="h-0.5 rounded-full bg-[#303030]"
									style={{ width: `${website.thisYear}%` }}
								/>
								<i
									className="h-0.5 rounded-full bg-[#a7d7f4]"
									style={{ width: `${website.lastYear}%` }}
								/>
								<i className="h-0.5 flex-1 rounded-full bg-[#dfe3e5]" />
							</span>
						</li>
					))}
				</ul>
			</div>

			<div className="rounded-[13px] bg-[#f5f7f8] p-4 lg:col-span-3">
				<h2 className="mb-1 text-[10px] font-semibold text-[#252525]">
					Traffic by Device
				</h2>
				<ChartContainer
					config={deviceChartConfig}
					className="aspect-auto h-40 w-full sm:h-44"
					initialDimension={{ width: 390, height: 190 }}
				>
					<BarChart
						data={devices}
						margin={{ top: 4, right: 4, bottom: 0, left: -18 }}
						accessibilityLayer
					>
						<CartesianGrid vertical={false} stroke="#e9edef" />
						<XAxis dataKey="name" tickMargin={8} {...axisProps} />
						<YAxis
							domain={[0, 35000]}
							ticks={[0, 10000, 20000, 30000]}
							tickFormatter={(value: number) =>
								value === 0 ? "0" : `${value / 1000}K`
							}
							width={36}
							{...axisProps}
						/>
						<ChartTooltip
							cursor={false}
							content={<ChartTooltipContent indicator="dot" />}
						/>
						<Bar
							dataKey="users"
							fill="var(--color-users)"
							radius={[6, 6, 6, 6]}
							barSize={22}
						>
							{devices.map((device) => (
								<Cell key={device.name} fill={device.color} />
							))}
						</Bar>
					</BarChart>
				</ChartContainer>
			</div>

			<div className="rounded-[13px] bg-[#f5f7f8] p-4 lg:col-span-3">
				<h2 className="mb-1 text-[10px] font-semibold text-[#252525]">
					Traffic by Location
				</h2>
				<div className="flex h-40 items-center sm:h-44">
					<ChartContainer
						config={locationChartConfig}
						className="aspect-square h-36 w-1/2 max-w-48"
						initialDimension={{ width: 180, height: 180 }}
					>
						<PieChart accessibilityLayer>
							<ChartTooltip
								cursor={false}
								content={<ChartTooltipContent nameKey="name" indicator="dot" />}
							/>
							<Pie
								data={locations}
								dataKey="value"
								nameKey="name"
								innerRadius="52%"
								outerRadius="78%"
								paddingAngle={2}
								stroke="none"
							>
								{locations.map((location) => (
									<Cell key={location.name} fill={location.color} />
								))}
							</Pie>
						</PieChart>
					</ChartContainer>
					<ul className="flex-1 space-y-3 pl-1 text-[9px]">
						{locations.map((location) => (
							<li
								key={location.name}
								className="flex items-center justify-between gap-2"
							>
								<span className="flex min-w-0 items-center gap-1.5 text-[#4b4b4b]">
									<i
										className="size-1.5 shrink-0 rounded-full"
										style={{ backgroundColor: location.color }}
									/>
									<span className="truncate">{location.name}</span>
								</span>
								<span className="shrink-0 text-[#333]">
									{location.value.toFixed(1)}%
								</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}

export default TrafficAnalytics;
