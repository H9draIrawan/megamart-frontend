import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

function CartHeader() {
	const navigate = useNavigate();
	return (
		<button
			type="button"
			onClick={() => navigate(-1)}
			className="mb-5 flex items-center gap-2 text-[13px] font-semibold text-[#313a49] transition-colors hover:text-[#202a3b]"
		>
			<ArrowLeft className="h-4 w-4" />
			Continue Shopping
		</button>
	);
}

export default CartHeader;
