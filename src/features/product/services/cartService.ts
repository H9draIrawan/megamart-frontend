import { requestApi } from "./service";

export const cartService = {
	getCart() {
		return requestApi("/carts", {
			method: "GET",
		});
	},
	addItems(data: Record<string, unknown>) {
		return requestApi("/carts", {
			method: "POST",
			data,
		});
	},
	deleteItems(data: Record<string, unknown>) {
		return requestApi("/carts", {
			method: "DELETE",
			data,
		});
	},
};
