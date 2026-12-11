function ProductTrafficChart() {
	const trafficMonths = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
	const bars = Array.from({ length: 48 }, (_, index) => ({
		red: 26 + ((index * 17 + 9) % 25),
		black: 38 + ((index * 23 + 13) % 42),
	}));

	return (
		<section className="mb-[7px] h-[153px] rounded-[13px] bg-white p-[10px] lg:h-[190px] lg:p-[14px]">
			<div className="flex items-center justify-between">
				<span className="text-[9px] font-semibold text-[#f04438]">Product Traffic</span>
				<div className="flex items-center gap-[7px] text-[7px]">
					<span className="flex items-center"><i className="mr-[3px] inline-block h-1 w-1 rounded-full bg-[#222]" />All</span>
					<span className="flex items-center"><i className="mr-[3px] inline-block h-1 w-1 rounded-full bg-[#178dff]" />SnowUI</span>
					<span className="flex items-center"><i className="mr-[3px] inline-block h-1 w-1 rounded-full bg-[#ff554b]" />Dashboard</span>
					<span className="rounded-[7px] bg-[#f3f3f3] px-[7px] py-[3px] text-[10px] text-[#444]">···</span>
				</div>
			</div>
			<div className="flex h-[108px] items-end justify-between gap-[2px] px-[3px] pt-[9px] lg:h-[140px]">
				{bars.map((bar, index) => (
					<div className="relative flex h-full flex-1 items-end justify-center gap-[2px]" key={index}>
						<span className="w-[3px] bg-[#333]" style={{ height: `${bar.black}%` }} />
						<span className="w-[3px] bg-[#ff5a50]" style={{ height: `${bar.red}%` }} />
					</div>
				))}
			</div>
			<div className="flex justify-between px-[3px] pt-[3px] text-[7px]">
				{trafficMonths.map((month) => <span key={month}>{month}</span>)}
			</div>
		</section>
	);
}

export default ProductTrafficChart;
