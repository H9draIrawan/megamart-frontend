import { useState } from "react";
import { Eye, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

function ProductInfo() {
	const [wishlisted, setWishlisted] = useState(false);

	return (
		<>
			<div className="mt-2 flex items-start justify-between gap-4">
				<h1 className="font-serif text-[29px] leading-tight text-[#242424]">
					Denim Jacket
				</h1>
				<Button
					type="button"
					onClick={() => setWishlisted((value) => !value)}
					aria-label={
						wishlisted ? "Remove from wishlist" : "Add to wishlist"
					}
					aria-pressed={wishlisted}
					variant="ghost"
					size="icon"
					className="mt-1 shrink-0 rounded-full border border-gray-100 shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
				>
					<Heart
						className={`h-4 w-4 ${
							wishlisted ? "fill-red-500 text-red-500" : "text-gray-700"
						}`}
					/>
				</Button>
			</div>

			<div className="mt-2 flex items-center gap-1.5">
				<div className="flex" aria-label="Rated 5 out of 5">
					{[1, 2, 3, 4, 5].map((star) => (
						<Star key={star} className="h-3.5 w-3.5 fill-[#222] text-[#222]" />
					))}
				</div>
				<span className="text-xs text-gray-600">(4)</span>
			</div>

			<div className="mt-3 flex items-baseline gap-2">
				<span className="text-[18px] font-semibold">$39.00</span>
				<span className="text-xs text-gray-400 line-through">$59.00</span>
				<span className="rounded-full bg-red-500 px-2 py-1 text-[9px] font-bold text-white">
					SAVE 33%
				</span>
			</div>

			<div className="mt-5 flex items-center gap-2 text-[11px] text-gray-500">
				<Eye className="h-3.5 w-3.5" />
				<span>24 people are viewing this right now</span>
			</div>

			<p className="mt-5 text-[10px] text-gray-500">
				Only <strong className="text-gray-800">9</strong> item(s) left in stock!
			</p>
			<div className="mt-2 h-0.5 w-full bg-gray-200">
				<div className="h-full w-[24%] bg-red-400" />
			</div>
		</>
	);
}

export default ProductInfo;
