import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import { useState } from "react";
import ProductHeader from "../components/ProductHeader";
import type { Product } from "../components/ProductCard";
import ProductGrid from "../components/ProductGrid";
import ProductPagination from "../components/ProductPagination";
import ProductToolbar, {
	type ProductSortOption,
} from "../components/ProductToolbar";

const products: Product[] = [
	{
		name: "Apple iPhone 15 Pro Max",
		category: "Smartphones",
		price: "$1,099",
		oldPrice: "$1,199",
		discount: "8% OFF",
		rating: "4.9",
		image:
			"https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=700&q=80",
	},
	{
		name: "Sony WH-1000XM5 Headphones",
		category: "Audio",
		price: "$348",
		oldPrice: "$399",
		discount: "13% OFF",
		rating: "4.8",
		image:
			"https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=80",
	},
	{
		name: "Apple Watch Series 9 GPS",
		category: "Wearables",
		price: "$329",
		oldPrice: "$399",
		discount: "18% OFF",
		rating: "4.7",
		image:
			"https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=700&q=80",
	},
	{
		name: "Canon EOS R50 Mirrorless Camera",
		category: "Cameras",
		price: "$679",
		oldPrice: "$799",
		discount: "15% OFF",
		rating: "4.9",
		image:
			"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
	},
	{
		name: "Samsung Galaxy Buds2 Pro",
		category: "Audio",
		price: "$179",
		oldPrice: "$229",
		discount: "22% OFF",
		rating: "4.6",
		image:
			"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=80",
	},
	{
		name: "Google Pixel 8 Pro",
		category: "Smartphones",
		price: "$799",
		oldPrice: "$899",
		discount: "11% OFF",
		rating: "4.8",
		image:
			"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=80",
	},
];

function ProductAllPage() {
	const [sortOption, setSortOption] = useState<ProductSortOption>("Featured");
	const [currentPage, setCurrentPage] = useState(1);
	const productsPerPage = 4;

	const visibleProducts = [...products].sort((first, second) => {
		if (sortOption === "Price: low to high") {
			const firstPrice = Number(first.price.replace(/[^0-9.]/g, ""));
			const secondPrice = Number(second.price.replace(/[^0-9.]/g, ""));
			return firstPrice - secondPrice;
		}

		if (sortOption === "Top rated") {
			return Number(second.rating) - Number(first.rating);
		}

		return 0;
	});
	const pageCount = Math.ceil(visibleProducts.length / productsPerPage);
	const paginatedProducts = visibleProducts.slice(
		(currentPage - 1) * productsPerPage,
		currentPage * productsPerPage,
	);

	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
				<ProductHeader />
				<ProductToolbar
					value={sortOption}
					onChange={(option) => {
						setSortOption(option);
						setCurrentPage(1);
					}}
				/>
				<ProductGrid products={paginatedProducts} />
				<ProductPagination
					currentPage={currentPage}
					pageCount={pageCount}
					onPageChange={setCurrentPage}
				/>
			</main>
			<Footer />
		</div>
	);
}

export default ProductAllPage;
