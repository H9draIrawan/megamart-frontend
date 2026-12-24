import { Button } from "@/components/ui/button";
import { env } from "@/config/env";
import type { Cart } from "@/types/cart";
import type { Product } from "@/types/product";
import { formatPrice } from "@/utils/formatData";
import {
	ArrowLeft,
	ImageOff,
	LoaderCircle,
	Minus,
	PackageCheck,
	Plus,
	ShoppingCart,
	Tag,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { cartService } from "../services/cartService";

type ProductDetailMainProps = {
	product: Product;
};

function ProductDetailMain({ product }: ProductDetailMainProps) {
	const navigate = useNavigate();
	const [loading, setLoading] = useState(true);
	const [cart, setCart] = useState<Cart>();
	const [quantity, setQuantity] = useState(1);

	const hasDiscount = product.discount > 0;
	const inStock = product.stock > 0;
	const discountedPrice = hasDiscount
		? product.price * (1 - product.discount / 100)
		: product.price;
	const cartItem = cart?.items.find(
		(item) => item.fk_product_id._id === product._id,
	);

	const handleCart = async () => {
		try {
			await cartService.addItems({
				fk_product_id: product._id,
				quantity,
			});

			const result = await cartService.getCart();
			setCart(result.data);
		} catch (error) {
			console.error("Failed to update cart", error);
		}
	};

	useEffect(() => {
		let isMounted = true;

		const loadedCart = async () => {
			try {
				const result = await cartService.getCart();
				if (isMounted) {
					setCart(result.data);
				}
			} finally {
				if (isMounted) setLoading(false);
			}
		};

		void loadedCart();
		return () => {
			isMounted = false;
		};
	}, []);

	useEffect(() => {
		setQuantity(cartItem?.quantity!);
	}, [cartItem]);

	return (
		<main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
			<Button
				variant="ghost"
				className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-gray-900"
				onClick={() => navigate(-1)}
			>
				<ArrowLeft className="size-4" aria-hidden="true" />
				Back to shopping
			</Button>
			<div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
				<section aria-label="Product image">
					<div className="relative flex aspect-square items-center justify-center overflow-hidden">
						{product.image ? (
							<img
								src={`${env.apiUrl}${product.image}`}
								alt={product.name}
								className="size-full object-contain"
							/>
						) : (
							<div className="flex flex-col items-center gap-3 text-gray-400">
								<ImageOff className="size-12" aria-hidden="true" />
								<span className="text-sm">Image unavailable</span>
							</div>
						)}
					</div>
				</section>

				<section className="py-1 sm:py-3">
					<p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold capitalize text-sky-700">
						<Tag className="size-3.5" aria-hidden="true" />
						{product.category}
					</p>
					<h1 className="text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl">
						{product.name}
					</h1>
					<p className="mt-2 text-sm text-gray-500">SKU: {product.sku}</p>

					<div className="mt-6 border-y border-gray-100 py-5">
						<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
							<span className="text-3xl font-bold tracking-tight text-gray-900">
								{formatPrice(discountedPrice)}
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

					<div className="mt-7">
						<p className="text-sm font-semibold text-gray-800">Quantity</p>
						<div className="mt-3 grid grid-cols-[112px_1fr] gap-3">
							<div className="flex h-12 items-center justify-between rounded-xl border border-gray-200 px-2">
								<Button
									type="button"
									aria-label="Decrease quantity"
									onClick={() => setQuantity((value) => Math.max(1, value - 1))}
									variant="ghost"
									size="icon-sm"
									disabled={quantity <= 1 || product.stock < 0}
									className="text-gray-500"
								>
									<Minus className="size-3.5" />
								</Button>
								<span className="text-xs" aria-live="polite">
									{quantity}
								</span>
								<Button
									type="button"
									aria-label="Increase quantity"
									onClick={() =>
										setQuantity((value) => Math.min(product.stock, value + 1))
									}
									variant="ghost"
									size="icon-sm"
									disabled={product.stock < 0 || quantity >= product.stock}
									className="text-gray-500"
								>
									<Plus className="size-3.5" />
								</Button>
							</div>
							{loading ? (
								<div
									className="flex items-center justify-center"
									role="status"
									aria-label="Loading"
								>
									<LoaderCircle className="size-10 animate-spin text-sky-600" />
								</div>
							) : (
								<Button
									type="button"
									disabled={product.stock < 0}
									size="lg"
									className="h-12 w-1/2 rounded-xl bg-sky-600 text-sm font-semibold text-white shadow-none hover:bg-sky-700"
									onClick={handleCart}
								>
									<ShoppingCart className="size-4" aria-hidden="true" />
									{cartItem ? "Update Cart" : "Add Cart"}
								</Button>
							)}
						</div>
					</div>
				</section>
			</div>
		</main>
	);
}

export default ProductDetailMain;
