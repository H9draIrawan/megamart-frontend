function CardProduct() {
	return (
		<section>
			<div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-2">
				<h2 className="text-sm font-semibold text-gray-700">
					Grab the best deal on{" "}
					<span className="text-sky-600">Smartphones</span>
				</h2>
				<a href="#phones" className="shrink-0 text-[10px] text-gray-500">
					View All <span className="text-sky-500">›</span>
				</a>
			</div>
			<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
				{[].map(({ name, price, oldPrice, discount, image }) => (
					<article
						key={name + image + price}
						className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition hover:border-sky-300 hover:shadow-md"
					>
						<div className="relative flex h-28 items-center justify-center bg-gray-50 p-3 sm:h-32">
							<img
								src={image}
								alt={name}
								className="h-full w-full object-contain mix-blend-multiply"
							/>
							<span className="absolute right-0 top-0 rounded-bl-lg bg-sky-500 px-2 py-1 text-[9px] font-bold text-white">
								{discount}
								<br />
								OFF
							</span>
						</div>
						<div className="p-2.5">
							<h3 className="truncate text-[10px] font-medium text-gray-700">
								{name}
							</h3>
							<p className="mt-1 text-[10px] font-semibold text-gray-900">
								{price}{" "}
								<span className="font-normal text-gray-400 line-through">
									{oldPrice}
								</span>
							</p>
							<p className="mt-2 text-[9px] font-medium text-emerald-600">
								Save - {oldPrice}
							</p>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}

export default CardProduct;
