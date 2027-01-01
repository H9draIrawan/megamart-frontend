import { cartService } from "@/services/cartService";
import type { Cart } from "@/types/cart";
import { useEffect, useState } from "react";

export default function useCart() {
	const [cart, setCart] = useState<Cart>();
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<Error | null>(null);

	useEffect(() => {
		let isMounted = true;

		const loadCart = async () => {
			setIsLoading(true);
			setError(null);

			try {
				const result = await cartService.getCart();
				if (isMounted) setCart(result.data);
			} catch (error) {
				if (isMounted) {
					setError(error instanceof Error ? error : new Error(String(error)));
				}
			} finally {
				if (isMounted) setIsLoading(false);
			}
		};

		void loadCart();
		return () => {
			isMounted = false;
		};
	}, []);

	return { cart, isLoading, error };
}
