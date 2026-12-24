import type { Cart } from "@/types/cart";
import CartHeader from "./CartHeader";
import CartItemSection from "./CartItemSection";
import CheckoutButton from "./CheckoutButton";
import IntructionsNote from "./IntructionsNote";
import OrderSummary from "./OrderSummary";

type CartMainProps = {
	cart: Cart;
	instructions: string;
	onInstructionsChange: (value: string) => void;
};

function CartMain({ cart, instructions, onInstructionsChange }: CartMainProps) {
	const items = cart.items;
	const itemCount = items.reduce((count, item) => count + item.quantity, 0);
	const subtotal = items.reduce((sum, item) => {
		const product = item.fk_product_id;
		const price = product.price * (1 - product.discount / 100);
		return sum + price * item.quantity;
	}, 0);
	const tax = subtotal * 0.08;
	const shipping = subtotal > 300 ? 15 : 0;
	const total = subtotal + tax + shipping;

	return (
		<main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:space-y-12 sm:py-10">
			<CartHeader />

			<div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_316px]">
				<section className="space-y-5">
					<CartItemSection items={items} itemCount={itemCount} />
					<IntructionsNote
						value={instructions}
						onChange={onInstructionsChange}
					/>
				</section>

				<aside className="space-y-5">
					<OrderSummary
						itemCount={itemCount}
						subtotal={subtotal}
						tax={tax}
						shipping={shipping}
						total={total}
					/>
					<CheckoutButton
						disabled={itemCount === 0}
						onCheckout={() => undefined}
					/>
				</aside>
			</div>
		</main>
	);
}

export default CartMain;
