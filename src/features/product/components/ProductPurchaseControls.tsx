import { useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

type ProductPurchaseControlsProps = {
	stock: number;
};

function ProductPurchaseControls({ stock }: ProductPurchaseControlsProps) {
	const [quantity, setQuantity] = useState(1);
	const inStock = stock > 0;

	return (
		<div className="mt-7">
			<p className="text-sm font-semibold text-gray-800">Quantity</p>
			<div className="mt-3 grid grid-cols-[112px_1fr] gap-3">
				<div className="flex h-12 items-center justify-between rounded-xl border border-gray-200 px-2">
					<Button
						type="button"
						aria-label="Decrease quantity"
						onClick={() => setQuantity((value) => Math.max(1, value - 1))}
						variant="ghost"
						size="icon-sm"
						disabled={quantity <= 1 || !inStock}
						className="text-gray-500"
					>
						<Minus className="size-3.5" />
					</Button>
					<span className="text-xs" aria-live="polite">
						{quantity}
					</span>
					<Button
						type="button"
						aria-label="Increase quantity"
						onClick={() =>
							setQuantity((value) => Math.min(stock, value + 1))
						}
						variant="ghost"
						size="icon-sm"
						disabled={!inStock || quantity >= stock}
						className="text-gray-500"
					>
						<Plus className="size-3.5" />
					</Button>
				</div>
				<Button
					type="button"
					disabled={!inStock}
					size="lg"
					className="h-12 rounded-xl bg-sky-600 text-sm font-semibold text-white shadow-none hover:bg-sky-700"
				>
					<ShoppingCart className="size-4" aria-hidden="true" />
					{inStock ? "Add to cart" : "Out of stock"}
				</Button>
			</div>
		</div>
	);
}

export default ProductPurchaseControls;
