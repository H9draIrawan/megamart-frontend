import Footer from "../../../layouts/Footer";
import Header from "../../../layouts/Header";
import NavPath from "../components/NavPath";

const products = [
	{
		name: "Apple iPhone 15 Pro Max",
		category: "Smartphones",
		price: "$1,099",
		oldPrice: "$1,199",
		discount: "8% OFF",
		rating: "4.9",
		image:
			"https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=700&q=80",
	},
	{
		name: "Sony WH-1000XM5 Headphones",
		category: "Audio",
		price: "$348",
		oldPrice: "$399",
		discount: "13% OFF",
		rating: "4.8",
		image:
			"https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=80",
	},
	{
		name: "Apple Watch Series 9 GPS",
		category: "Wearables",
		price: "$329",
		oldPrice: "$399",
		discount: "18% OFF",
		rating: "4.7",
		image:
			"https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=700&q=80",
	},
	{
		name: "Canon EOS R50 Mirrorless Camera",
		category: "Cameras",
		price: "$679",
		oldPrice: "$799",
		discount: "15% OFF",
		rating: "4.9",
		image:
			"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
	},
	{
		name: "Samsung Galaxy Buds2 Pro",
		category: "Audio",
		price: "$179",
		oldPrice: "$229",
		discount: "22% OFF",
		rating: "4.6",
		image:
			"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=80",
	},
	{
		name: "Google Pixel 8 Pro",
		category: "Smartphones",
		price: "$799",
		oldPrice: "$899",
		discount: "11% OFF",
		rating: "4.8",
		image:
			"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=80",
	},
];

function ProductPage() {
	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
				<NavPath />

				<section className="mb-8 overflow-hidden rounded-2xl bg-linear-to-r from-sky-600 to-cyan-500 px-6 py-8 text-white sm:px-10 sm:py-10">
					<div className="max-w-xl">
						<p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-100">
							The latest & greatest
						</p>
						<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
							Find your next favorite.
						</h1>
						<p className="mt-3 max-w-md text-sm leading-6 text-sky-50">
							Explore handpicked tech and everyday essentials, with deals worth
							getting excited about.
						</p>
						<a
							href="#products"
							className="mt-5 inline-flex rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black shadow-sm transition hover:bg-sky-50"
						>
							Shop all products <span className="ml-2">→</span>
						</a>
					</div>
				</section>

				<div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
					<div>
						<p className="text-xs font-medium text-sky-600">CURATED FOR YOU</p>
						<h2 className="mt-1 text-2xl font-bold tracking-tight">
							Popular products
						</h2>
						<p className="mt-1 text-sm text-gray-500">
							Discover what everyone's shopping right now.
						</p>
					</div>
					<label className="flex items-center gap-2 self-start text-sm text-gray-500 sm:self-auto">
						Sort by
						<select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-sky-400">
							<option>Featured</option>
							<option>Price: low to high</option>
							<option>Top rated</option>
						</select>
					</label>
				</div>

				<div
					id="products"
					className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
				>
					{products.map((product) => (
						<article
							key={product.name}
							className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
						>
							<div className="relative aspect-4/3 overflow-hidden bg-gray-50 p-4">
								<img
									src={product.image}
									alt={product.name}
									className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
								/>
								<span className="absolute left-3 top-3 rounded-full bg-sky-600 px-2.5 py-1 text-[10px] font-bold text-white">
									{product.discount}
								</span>
								<button
									type="button"
									aria-label={`Add ${product.name} to wishlist`}
									className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white text-gray-400 shadow-sm transition hover:text-rose-500"
								>
									♡
								</button>
							</div>
							<div className="p-4">
								<p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
									{product.category}
								</p>
								<h3 className="mt-1 min-h-10 text-sm font-semibold leading-5 text-gray-800">
									{product.name}
								</h3>
								<div className="mt-2 flex items-center gap-1 text-xs">
									<span className="text-amber-400">★</span>
									<span className="font-semibold text-gray-700">
										{product.rating}
									</span>
									<span className="text-gray-400">(128)</span>
								</div>
								<div className="mt-3 flex items-baseline gap-2">
									<span className="text-base font-bold text-gray-900">
										{product.price}
									</span>
									<span className="text-xs text-gray-400 line-through">
										{product.oldPrice}
									</span>
								</div>
								<button
									type="button"
									className="mt-4 w-full rounded-lg border border-sky-600 py-2 text-xs font-semibold text-sky-700 transition hover:bg-sky-600 hover:text-white"
								>
									Add to cart
								</button>
							</div>
						</article>
					))}
				</div>
			</main>
			<Footer />
		</div>
	);
}

export default ProductPage;
