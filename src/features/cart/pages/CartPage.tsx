import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import { useState } from "react";
import CartMain from "../components/CartMain";
import { LoaderCircle } from "lucide-react";
import useCart from "../../../hooks/use-cart";

function CartPage() {
	const { cart, isLoading, error } = useCart();
	const [instructions, setInstructions] = useState("");

	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			{isLoading ? (
				<div
					className="flex min-h-screen items-center justify-center"
					role="status"
					aria-label="Loading"
				>
					<LoaderCircle className="h-10 w-10 animate-spin text-blue-600" />
				</div>
			) : cart ? (
				<CartMain
					cart={cart}
					instructions={instructions}
					onInstructionsChange={setInstructions}
				/>
			) : (
				<div className="mx-auto max-w-7xl px-4 py-8" role="alert">
					Unable to load your cart{error ? `: ${error.message}` : "."}
				</div>
			)}

			<Footer />
		</div>
	);
}

export default CartPage;
