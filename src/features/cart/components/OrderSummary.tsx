type OrderSummaryProps = {
	itemCount: number;
	subtotal: number;
	tax: number;
	shipping: number;
	total: number;
};

function OrderSummary({
	itemCount,
	subtotal,
	tax,
	shipping,
	total,
}: OrderSummaryProps) {
	return (
		<>
			<div className="rounded-xl border border-[#dfe4ec] bg-white p-5">
				<h2 className="text-[14px] font-semibold">Order Summary</h2>
				<div className="mt-5 space-y-4 text-[12px]">
					<div className="flex justify-between">
						<span>Subtotal ({itemCount} items)</span>
						<strong>${subtotal.toFixed(2)}</strong>
					</div>
					<div className="flex justify-between">
						<span>Tax</span>
						<strong>${tax.toFixed(2)}</strong>
					</div>
					<div className="flex justify-between">
						<span>Shipping</span>
						<strong>${shipping.toFixed(2)}</strong>
					</div>
				</div>
				<div className="mt-5 border-t border-[#edf0f4] pt-4">
					<div className="flex items-center justify-between text-[15px] font-semibold">
						<span>Total</span>
						<span>${total.toFixed(2)}</span>
					</div>
				</div>
			</div>
		</>
	);
}

export default OrderSummary;
