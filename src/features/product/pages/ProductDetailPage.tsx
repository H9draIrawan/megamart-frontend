import { Button } from "@/components/ui/button";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import type { Product } from "@/types/product";
import { ArrowLeft, LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ProductImage from "../components/ProductImage";
import ProductInfo from "../components/ProductInfo";
import ProductPurchaseControls from "../components/ProductPurchaseControls";
import { productService } from "../services/productService";

function ProductDetailPage() {
	const { state } = useLocation();
	const navigate = useNavigate();

	const [loading, setLoading] = useState(true);
	const [product, setProduct] = useState<Product>();

	useEffect(() => {
		let isMounted = true;

		if (!state) {
			return () => {
				isMounted = false;
			};
		}

		const loadedProduct = async () => {
			try {
				const result = await productService.getProduct(state);
				if (isMounted) setProduct(result.data);
			} finally {
				if (isMounted) setLoading(false);
			}
		};

		void loadedProduct();
		return () => {
			isMounted = false;
		};
	}, [state]);

	return (
		<div className="min-h-screen bg-white text-[#171717]">
			<Header />
			{loading ? (
				<div
					className="flex items-center justify-center"
					role="status"
					aria-label="Loading"
				>
					<LoaderCircle className="size-10 animate-spin text-sky-600" />
				</div>
			) : (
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
							<ProductImage src={product?.image!} alt={product?.name!} />
						</section>

						<section className="py-1 sm:py-3">
							<ProductInfo product={product!} />
							<ProductPurchaseControls stock={product?.stock!} />
						</section>
					</div>
				</main>
			)}
			<Footer />
		</div>
	);
}

export default ProductDetailPage;
