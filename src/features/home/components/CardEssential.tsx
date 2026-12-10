const essentials = [
	["🛒", "Daily Essentials"],
	["🥕", "Vegetables"],
	["🍇", "Fruits"],
	["🍓", "Strawberry"],
	["🥭", "Mango"],
	["🍒", "Cherry"],
];

function CardEssential() {
	return (
		<section>
			<div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-2">
				<h2 className="text-sm font-semibold text-gray-700">
					Daily <span className="text-sky-600">Essentials</span>
				</h2>
				<a href="#essentials" className="text-[10px] text-gray-500">
					View All <span className="text-sky-500">›</span>
				</a>
			</div>
			<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
				{essentials.map(([icon, label], index) => (
					<a
						href={`#${label}`}
						key={label}
						className={`overflow-hidden rounded-xl border bg-white text-center ${index === 0 ? "border-sky-300 shadow-sm" : "border-gray-100"}`}
					>
						<div className="flex h-20 items-center justify-center bg-gray-50 text-4xl">
							{icon}
						</div>
						<div className="p-2">
							<p className="text-[9px] text-gray-500">{label}</p>
							<p className="mt-1 text-[10px] font-semibold text-gray-800">
								UP to 50% OFF
							</p>
						</div>
					</a>
				))}
			</div>
		</section>
	);
}

export default CardEssential;
