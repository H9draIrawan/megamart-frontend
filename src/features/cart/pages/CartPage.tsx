import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import { useState } from "react";
import CartHeader from "../components/CartHeader";
import type { CartItemData } from "../components/CartItem";
import CartItemSection from "../components/CartItemSection";
import CheckoutButton from "../components/CheckoutButton";
import IntructionsNote from "../components/IntructionsNote";
import OrderSummary from "../components/OrderSummary";

const cartItems: CartItemData[] = [
	{
		id: 1,
		name: "Monstera Deliciosa Study",
		artist: "Elena Botanical",
		size: '8" × 10"',
		medium: "Watercolor on Paper",
		price: 85,
		quantity: 1,
		image:
			"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=500&q=85",
	},
	{
		id: 2,
		name: "Eucalyptus Branch",
		artist: "Elena Botanical",
		size: '11" × 14"',
		medium: "Gouache on Paper",
		price: 75,
		quantity: 2,
		image:
			"https://images.unsplash.com/photo-1496440737103-cd596325d314?auto=format&fit=crop&w=500&q=85",
	},
	{
		id: 3,
		name: "Fern Collection",
		artist: "Elena Botanical",
		size: '16" × 20"',
		medium: "Mixed Media",
		price: 120,
		quantity: 1,
		image:
			"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=500&q=85",
	},
];

function CartPage() {
	const [items, setItems] = useState(cartItems);
	const [instructions, setInstructions] = useState("");
	const subtotal = items.reduce(
		(sum, item) => sum + item.price * item.quantity,
		0,
	);
	const tax = subtotal * 0.08;
	const shipping = subtotal > 300 ? 15 : 0;
	const total = subtotal + tax + shipping;

	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:space-y-12 sm:py-10">
				<CartHeader />

				<div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_316px]">
					<section className="space-y-5">
						<CartItemSection items={items} />
						<IntructionsNote value={instructions} onChange={setInstructions} />
					</section>

					<aside className="space-y-5">
						<OrderSummary
							subtotal={subtotal}
							tax={tax}
							shipping={shipping}
							total={total}
						/>
						<CheckoutButton
							disabled={items.length === 0}
							onCheckout={() => undefined}
						/>
					</aside>
				</div>
			</main>
			<Footer />
		</div>
	);
}

export default CartPage;
