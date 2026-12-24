import { ShoppingBag } from "lucide-react";
import type { Cart } from "@/types/cart";
import CartItem from "./CartItem";

type CartItemSectionProps = {
	items: Cart["items"];
	itemCount: number;
};

function CartItemSection({ items, itemCount }: CartItemSectionProps) {
	return (
		<div className="rounded-xl border border-[#dfe4ec] bg-white">
			<div className="flex items-center gap-2 border-b border-[#edf0f4] px-4 py-5 text-[14px] font-semibold">
				<ShoppingBag className="h-4.5 w-4.5" />
				<span>Shopping Cart ({itemCount} items)</span>
			</div>

			<div className="divide-y divide-[#edf0f4] px-4">
				{items.length > 0 ? (
					items.map((item) => (
						<CartItem key={item.fk_product_id._id} item={item} />
					))
				) : (
					<div className="py-12 text-center">
						<p className="text-[14px] font-semibold">Your cart is empty</p>
						<p className="mt-1 text-[12px] text-[#98a2b3]">
							Add some artwork to continue shopping.
						</p>
					</div>
				)}
			</div>
		</div>
	);
}

export default CartItemSection;
