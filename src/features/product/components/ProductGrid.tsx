import { Button } from "@/components/ui/button";
import { env } from "@/config/env";
import type { Product } from "@/types/product";
import { formatPrice } from "@/utils/formatData";
import { ImageOff } from "lucide-react";

type ProductGridProps = {
	products: Product[];
};

function ProductGrid({ products }: ProductGridProps) {
	return (
		<div
			id="products"
			className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5 lg:grid-cols-5"
		>
			{products.map((product) => {
				const hasDiscount = product.discount > 0;
				const discountedPrice = product.price * (1 - product.discount / 100);
				const isInStock = product.stock > 0;

				return (
					<article
						key={product._id}
						className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200/80 bg-white transition duration-200 hover:border-gray-300 hover:shadow-md cursor-pointer"
					>
						<div className="relative aspect-square overflow-hidden bg-gray-50">
							{product.image ? (
								<img
									src={`${env.apiUrl}${product.image}`}
									alt={product.name}
									className="size-full object-cover"
								/>
							) : (
								<div className="flex size-full items-center justify-center text-gray-500">
									<ImageOff size={36} />
								</div>
							)}
							{hasDiscount && (
								<span className="absolute left-2 top-2 rounded-full bg-red-500 px-2 py-1 text-xs font-semibold text-white">
									-{product.discount}%
								</span>
							)}
						</div>
						<div className="flex flex-1 flex-col p-3 sm:p-4 gap-1">
							<p className="truncate text-sm font-medium uppercase tracking-wide text-gray-500">
								{product.category}
							</p>
							<h3 className="line-clamp-2 min-h-10 font-semibold leading-5 text-gray-800">
								{product.name}
							</h3>
							<div className="flex min-h-10 flex-col justify-center">
								<p className="text-sm font-bold text-gray-900">
									{formatPrice(hasDiscount ? discountedPrice : product.price)}
								</p>
								{hasDiscount && (
									<p className="text-xs text-gray-400 line-through">
										{formatPrice(product.price)}
									</p>
								)}
							</div>
							<p
								className={`text-xs font-medium ${
									isInStock ? "text-emerald-600" : "text-red-500"
								}`}
							>
								{isInStock ? `Stok tersedia (${product.stock})` : "Stok habis"}
							</p>
							<Button
								type="button"
								disabled={!isInStock}
								className="mt-4 h-9 w-full rounded-lg bg-sky-600 text-xs font-semibold text-white shadow-none transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-gray-300"
							>
								{isInStock ? "Add to cart" : "Stok habis"}
							</Button>
						</div>
					</article>
				);
			})}
		</div>
	);
}

export default ProductGrid;
