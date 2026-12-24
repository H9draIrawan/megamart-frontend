import { env } from "@/config/env";
import type { Cart } from "@/types/cart";
import { Minus, Plus, Trash2 } from "lucide-react";

type CartItemProps = {
	item: Cart["items"][number];
};

function CartItem({ item }: CartItemProps) {
	const product = item.fk_product_id;
	const price = product.price * (1 - product.discount / 100);

	return (
		<article className="grid grid-cols-[104px_1fr_auto] gap-4 py-4 max-sm:grid-cols-[84px_1fr]">
			<img
				src={product.image ? `${env.apiUrl}${product.image}` : undefined}
				alt={product.name}
				className="h-26 w-26 rounded-lg object-cover max-sm:h-21 max-sm:w-21"
			/>
			<div className="min-w-0 pt-1">
				<h2 className="text-[14px] font-semibold leading-5">{product.name}</h2>
				<p className="mt-2 text-[11px] text-[#91a0b3]">
					{product.category}
					<span className="mx-2">·</span>
					{product.sku}
				</p>
				<div className="mt-3 flex items-center gap-2">
					<button
						type="button"
						className="grid h-7 w-7 place-items-center rounded-md border border-[#dde3ed] text-[#68758a] transition-colors hover:bg-[#f7f9fc]"
						aria-label={`Decrease quantity of ${product.name}`}
						disabled={item.quantity <= 1}
					>
						<Minus className="h-3.5 w-3.5" />
					</button>
					<span className="grid h-7 w-7 place-items-center rounded-md border border-[#edf0f4] bg-[#fafbfc] text-[12px]">
						{item.quantity}
					</span>
					<button
						type="button"
						className="grid h-7 w-7 place-items-center rounded-md border border-[#dde3ed] text-[#68758a] transition-colors hover:bg-[#f7f9fc]"
						aria-label={`Increase quantity of ${product.name}`}
					>
						<Plus className="h-3.5 w-3.5" />
					</button>
				</div>
			</div>
			<div className="flex min-w-22 flex-col items-end justify-between py-1 max-sm:col-span-2 max-sm:flex-row max-sm:items-center">
				<div className="text-right">
					<p className="text-[13px] font-semibold">${price.toFixed(2)}</p>
					{item.quantity > 1 && (
						<p className="mt-1 text-[11px] text-[#9aa4b5]">
							${(price * item.quantity).toFixed(2)} total
						</p>
					)}
				</div>
				<button
					type="button"
					className="flex items-center gap-1.5 text-[11px] font-medium text-[#ff5a61] transition-colors hover:text-[#df4148]"
				>
					<Trash2 className="h-4 w-4" />
					Remove
				</button>
			</div>
		</article>
	);
}

export default CartItem;
