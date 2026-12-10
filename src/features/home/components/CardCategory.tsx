const categories = [
	["📱", "Mobile"],
	["🧴", "Cosmetics"],
	["📷", "Electronics"],
	["🛋️", "Furniture"],
	["⌚", "Watches"],
	["🪴", "Decor"],
	["📿", "Accessories"],
];

function CardCategory() {
	return (
		<section>
			<div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-2">
				<h2 className="text-sm font-semibold text-gray-700">
					Shop From <span className="text-sky-600">Top Categories</span>
				</h2>
				<a href="#categories" className="text-[10px] text-gray-500">
					View All <span className="text-sky-500">›</span>
				</a>
			</div>
			<div className="grid grid-cols-4 gap-3 sm:grid-cols-7">
				{categories.map(([icon, label], index) => (
					<a
						href={`#${label}`}
						key={label}
						className={`flex flex-col items-center gap-2 text-center ${index === 0 ? "text-sky-700" : "text-gray-700"}`}
					>
						<span
							className={`flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 text-3xl ${index === 0 ? "border border-sky-400 shadow-sm" : ""}`}
						>
							{icon}
						</span>
						<span className="text-[10px]">{label}</span>
					</a>
				))}
			</div>
		</section>
	);
}

export default CardCategory;
