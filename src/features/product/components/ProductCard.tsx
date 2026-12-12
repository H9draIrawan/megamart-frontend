import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export type Product = {
	name: string;
	category: string;
	price: string;
	oldPrice: string;
	discount: string;
	rating: string;
	image: string;
};

type ProductCardProps = {
	product: Product;
};

function ProductCard({ product }: ProductCardProps) {
	const navigate = useNavigate();

	return (
		<article
			onDoubleClick={(event) => {
				if (event.target instanceof Element && event.target.closest("button")) {
					return;
				}

				const productId = product.name
					.toLowerCase()
					.replace(/[^a-z0-9]+/g, "-")
					.replace(/^-|-$/g, "");
				navigate(`/products/${productId}`);
			}}
			className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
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
				<Button
					type="button"
					aria-label={`Add ${product.name} to wishlist`}
					className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white text-gray-400 shadow-sm transition hover:text-rose-500"
				>
					<Heart className="h-4 w-4" />
				</Button>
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
					<span className="font-semibold text-gray-700">{product.rating}</span>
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
				<Button
					type="button"
					className="mt-4 w-full rounded-lg border border-sky-600 py-2 text-xs font-semibold text-sky-700 transition hover:bg-sky-600 hover:text-white"
				>
					Add to cart
				</Button>
			</div>
		</article>
	);
}

export default ProductCard;
