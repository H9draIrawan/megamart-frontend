import { CreditCard } from "lucide-react";

type CheckoutButtonProps = {
	disabled?: boolean;
	onCheckout?: () => void;
};

function CheckoutButton({ disabled = false, onCheckout }: CheckoutButtonProps) {
	return (
		<button
			type="button"
			onClick={onCheckout}
			disabled={disabled}
			className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#202a3b] text-[12px] font-medium text-white shadow-sm transition-colors hover:bg-[#303c50] disabled:cursor-not-allowed disabled:opacity-50"
		>
			<CreditCard className="h-4 w-4" />
			Proceed to Checkout
		</button>
	);
}

export default CheckoutButton;