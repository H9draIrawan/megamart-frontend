import { LoaderCircle } from "lucide-react";
import Footer from "../../../layouts/Footer";
import Header from "../../../layouts/Header";
import ProductGrid from "../components/ProductGrid";
import ProductHeader from "../components/ProductHeader";
import ProductHero from "../components/ProductHero";
import ProductToolbar from "../components/ProductToolbar";
import useProduct from "../hooks/use-product";

function ProductPage() {
	const { products, isLoading, error } = useProduct.useProducts({});

	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<ProductHeader />
				<ProductHero />
				<ProductToolbar />
				{isLoading ? (
					<div
						className="flex min-h-screen items-center justify-center"
						role="status"
						aria-label="Loading"
					>
						<LoaderCircle className="h-10 w-10 animate-spin text-blue-600" />
					</div>
				) : error ? (
					<div role="alert">Unable to load products: {error.message}</div>
				) : (
					<ProductGrid products={products?.data ?? []} />
				)}
			</main>
			<Footer />
		</div>
	);
}

export default ProductPage;
