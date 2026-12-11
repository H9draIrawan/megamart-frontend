function UserActivityChart() {
	const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
	const points = [[70,105],[190,125],[333,105],[476,55],[604,72],[812,62]];

	return (
		<section className="relative mb-[7px] h-[185px] rounded-[13px] bg-white p-[11px] lg:h-[220px] lg:p-[15px]">
			<div className="flex h-[17px] items-center justify-between">
				<div className="flex gap-[13px] text-[8px] text-[#aaa]">
					<span className="font-semibold text-[#a832ef]">Users</span><span>Projects</span><span>Operating Status</span>
				</div>
				<div className="flex items-center gap-[5px]">
					<span className="rounded-[7px] bg-[#f3f3f3] px-2 py-1 text-[8px] text-[#444]">Week⌄</span>
					<span className="rounded-[7px] bg-[#f3f3f3] px-2 py-1 text-[8px] text-[#444]">⌁⌄</span>
					<span className="rounded-[7px] bg-[#f3f3f3] px-[7px] py-[3px] text-[10px] text-[#444]">···</span>
				</div>
			</div>
			<svg className="mt-1 h-[132px] w-full overflow-visible sm:h-[119px] lg:h-[165px]" viewBox="0 0 900 180" preserveAspectRatio="none" aria-label="User activity chart">
				<defs>
					<linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
						<stop offset="0%" stopColor="#bd62ff" stopOpacity=".10" />
						<stop offset="100%" stopColor="#bd62ff" stopOpacity="0" />
					</linearGradient>
				</defs>
				<path d="M0 112 C30 107 42 98 70 105 S89 150 118 139 S158 129 190 125 S230 100 262 100 S300 110 333 105 S370 51 402 52 S445 58 476 55 S512 13 540 34 S570 85 604 72 S637 56 666 64 S708 90 738 98 S782 68 812 62 S860 59 900 56 L900 180 L0 180Z" fill="url(#areaFill)" />
				<path d="M0 112 C30 107 42 98 70 105 S89 150 118 139 S158 129 190 125 S230 100 262 100 S300 110 333 105 S370 51 402 52 S445 58 476 55 S512 13 540 34 S570 85 604 72 S637 56 666 64 S708 90 738 98 S782 68 812 62 S860 59 900 56" fill="none" stroke="#c45cff" strokeWidth="1.3" />
				{points.map(([x, y]) => (
					<g key={x}>
						<circle cx={x} cy={y} r="6" fill="#252525" />
						<circle cx={x} cy={y} r="2.5" fill="white" />
					</g>
				))}
			</svg>
			<div className="mt-[-1px] flex justify-around px-[3%] text-[7px] text-[#333]">
				{months.map((month) => <span key={month}>{month}</span>)}
			</div>
		</section>
	);
}

export default UserActivityChart;
