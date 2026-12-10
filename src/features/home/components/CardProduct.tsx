type Product = {
	name: string;
	price: string;
	oldPrice: string;
	discount: string;
	image: string;
};

const products: Product[] = [
	{
		name: "Galaxy S22 Ultra",
		price: "₹32999",
		oldPrice: "₹74999",
		discount: "55%",
		image:
			"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=320&q=80",
	},
	{
		name: "Galaxy M13 4GB | 64 GB",
		price: "₹10499",
		oldPrice: "₹14999",
		discount: "35%",
		image:
			"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=320&q=80",
	},
	{
		name: "Galaxy M33 4GB | 64 GB",
		price: "₹12999",
		oldPrice: "₹22999",
		discount: "45%",
		image:
			"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=320&q=80",
	},
	{
		name: "Galaxy M53 4GB | 64 GB",
		price: "₹31999",
		oldPrice: "₹44999",
		discount: "30%",
		image:
			"https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=320&q=80",
	},
	{
		name: "Galaxy S22 Ultra",
		price: "₹67999",
		oldPrice: "₹85999",
		discount: "45%",
		image:
			"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=320&q=80",
	},
];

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
				{products.map(({ name, price, oldPrice, discount, image }) => (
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
