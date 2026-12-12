import Header from "@/layouts/Header";
import Footer from "@/layouts/Footer";
import ProductImage from "../components/ProductImage";
import ProductInfo from "../components/ProductInfo";
import ProductPurchaseControls from "../components/ProductPurchaseControls";

const productImage =
	"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=90";

function ProductDetailPage() {
	return (
		<div className="min-h-screen bg-white text-[#171717]">
			<Header />
			<main className="mx-auto max-w-302.5 px-5 py-8 lg:px-8 lg:py-10">
				<div className="grid gap-8 lg:grid-cols-[58%_42%]">
					<section>
						<ProductImage src={productImage} alt="Denim jacket" />
					</section>

					<section className="px-0 pt-1 lg:px-5">
						<ProductInfo />
						<ProductPurchaseControls />
					</section>
				</div>
			</main>
			<Footer />
		</div>
	);
}

export default ProductDetailPage;
