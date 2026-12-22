import type { ProductData } from "@/types/product";
import { LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import Footer from "../../../layouts/Footer";
import Header from "../../../layouts/Header";
import ProductGrid from "../components/ProductGrid";
import ProductHeader from "../components/ProductHeader";
import ProductHero from "../components/ProductHero";
import ProductToolbar from "../components/ProductToolbar";
import { productService } from "../services/productService";

function ProductPage() {
	const [loading, setLoading] = useState(true);
	const [products, setProducts] = useState<ProductData>();
	const [filter] = useState({
		category: "",
		sort_by: "createdAt",
	});
	const [search] = useState("");
	const [page] = useState(1);
	const [limit] = useState(10);
	const [sort] = useState("desc");

	useEffect(() => {
		let isMounted = true;

		const loadedProduct = async () => {
			try {
				const result = await productService.getAllProducts(
					search,
					filter,
					page,
					limit,
					sort,
				);
				setProducts(result.data);
			} finally {
				if (isMounted) setLoading(false);
			}
		};

		void loadedProduct();
		return () => {
			isMounted = false;
		};
	}, []);

	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<ProductHeader />
				<ProductHero />
				<ProductToolbar />
				{loading ? (
					<div
						className="flex min-h-screen items-center justify-center"
						role="status"
						aria-label="Loading"
					>
						<LoaderCircle className="h-10 w-10 animate-spin text-blue-600" />
					</div>
				) : (
					<ProductGrid products={products?.data!} />
				)}
			</main>
			<Footer />
		</div>
	);
}

export default ProductPage;
