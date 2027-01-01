import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import { LoaderCircle } from "lucide-react";
import { useParams } from "react-router-dom";
import ProductInfo from "../components/ProductInfo";
import useProduct from "../hooks/use-product";

function ProductDetailPage() {
	const { id } = useParams();
	const { product, isLoading, error } = useProduct.useProductById(id);

	return (
		<div className="min-h-screen bg-white text-[#171717]">
			<Header />
			{isLoading ? (
				<div
					className="flex items-center justify-center"
					role="status"
					aria-label="Loading"
				>
					<LoaderCircle className="size-10 animate-spin text-sky-600" />
				</div>
			) : error ? (
				<div className="mx-auto max-w-7xl px-4 py-8" role="alert">
					Unable to load product: {error.message}
				</div>
			) : product ? (
				<ProductInfo product={product} />
			) : (
				<div className="mx-auto max-w-7xl px-4 py-8" role="alert">
					Product not found.
				</div>
			)}
			<Footer />
		</div>
	);
}

export default ProductDetailPage;
