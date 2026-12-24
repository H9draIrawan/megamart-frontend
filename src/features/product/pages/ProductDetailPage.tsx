import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import type { Product } from "@/types/product";
import { LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductDetailMain from "../components/ProductDetailMain";
import { productService } from "../services/productService";

function ProductDetailPage() {
	const { state } = useLocation();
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
				<ProductDetailMain product={product!} />
			)}
			<Footer />
		</div>
	);
}

export default ProductDetailPage;
