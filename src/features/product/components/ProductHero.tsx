import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function ProductHero() {
	return (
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
				<Link
					to={"all"}
					className="mt-5 inline-flex items-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black shadow-sm transition hover:bg-sky-50"
				>
					Shop all products
					<ArrowRight className="ml-2 h-4 w-4" />
				</Link>
			</div>
		</section>
	);
}

export default ProductHero;
