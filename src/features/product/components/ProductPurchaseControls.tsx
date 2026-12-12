import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

function ProductPurchaseControls() {
	const [quantity, setQuantity] = useState(1);

	return (
		<div className="mt-5">
			<p className="text-xs font-semibold">Quantity</p>
			<div className="mt-2 grid grid-cols-[92px_1fr] gap-3">
				<div className="flex h-9 items-center justify-between rounded-md border border-gray-300 px-2">
					<Button
						type="button"
						aria-label="Decrease quantity"
						onClick={() => setQuantity((value) => Math.max(1, value - 1))}
						variant="ghost"
						size="icon-sm"
						className="text-gray-500"
					>
						<Minus className="h-3 w-3" />
					</Button>
					<span className="text-xs" aria-live="polite">
						{quantity}
					</span>
					<Button
						type="button"
						aria-label="Increase quantity"
						onClick={() => setQuantity((value) => value + 1)}
						variant="ghost"
						size="icon-sm"
						className="text-gray-500"
					>
						<Plus className="h-3 w-3" />
					</Button>
				</div>
				<Button
					type="button"
					variant="outline"
					size="lg"
					className="border-gray-700 text-xs font-semibold text-gray-800 hover:bg-gray-900 hover:text-white"
				>
					Add to cart
				</Button>
			</div>
		</div>
	);
}

export default ProductPurchaseControls;
