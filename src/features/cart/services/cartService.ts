import { requestApi } from "./service";

export const cartService = {
	getCart() {
		return requestApi("/carts", {
			method: "GET",
		});
	},
};
