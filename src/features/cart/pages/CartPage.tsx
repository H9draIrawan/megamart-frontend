import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import type { Cart } from "@/types/cart";
import { useEffect, useState } from "react";
import CartMain from "../components/CartMain";
import { cartService } from "../services/cartService";
import { LoaderCircle } from "lucide-react";

function CartPage() {
	const [loading, setLoading] = useState(true);
	const [cart, setCart] = useState<Cart>();
	const [instructions, setInstructions] = useState("");

	useEffect(() => {
		let isMounted = true;

		const loadedCarts = async () => {
			try {
				const result = await cartService.getCart();
				if (isMounted) setCart(result.data);
			} finally {
				if (isMounted) setLoading(false);
			}
		};

		void loadedCarts();
		return () => {
			isMounted = false;
		};
	}, []);

	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			{loading ? (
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
					Unable to load your cart.
				</div>
			)}

			<Footer />
		</div>
	);
}

export default CartPage;
