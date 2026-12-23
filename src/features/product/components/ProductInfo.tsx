import type { Product } from "@/types/product";
import { formatPrice } from "@/utils/formatData";
import { PackageCheck, Tag } from "lucide-react";

type ProductInfoProps = {
	product: Product;
};

function ProductInfo({ product }: ProductInfoProps) {
	const hasDiscount = product.discount > 0;
	const discountedPrice = product.price * (1 - product.discount / 100);
	const inStock = product.stock > 0;

	return (
		<>
			<div className="flex items-start justify-between gap-4">
				<div className="min-w-0">
					<p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold capitalize text-sky-700">
						<Tag className="size-3.5" aria-hidden="true" />
						{product.category}
					</p>
					<h1 className="text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl">
						{product.name}
					</h1>
					<p className="mt-2 text-sm text-gray-500">SKU: {product.sku}</p>
				</div>
			</div>

			<div className="mt-6 border-y border-gray-100 py-5">
				<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
					<span className="text-3xl font-bold tracking-tight text-gray-900">
						{formatPrice(hasDiscount ? discountedPrice : product.price)}
					</span>
					{hasDiscount && (
						<>
							<span className="text-base text-gray-400 line-through">
								{formatPrice(product.price)}
							</span>
							<span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600">
								-{product.discount}%
							</span>
						</>
					)}
				</div>
			</div>

			<div className="mt-5 flex items-center gap-2 text-sm">
				<PackageCheck
					className={`size-4 ${inStock ? "text-emerald-600" : "text-red-500"}`}
					aria-hidden="true"
				/>
				<span className={inStock ? "text-emerald-700" : "text-red-600"}>
					{inStock ? `${product.stock} items available` : "Out of stock"}
				</span>
			</div>

			<p className="mt-6 whitespace-pre-line text-sm leading-7 text-gray-600">
				{product.description || "No description available."}
			</p>
		</>
	);
}

export default ProductInfo;
