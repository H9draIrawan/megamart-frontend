import { requestApi } from "./service";

export const orderService = {
	getAllOrders(
		search: string,
		filter: Record<string, unknown>,
		page: number,
		limit: number,
		sort: string,
	) {
		const query = new URLSearchParams({
			search: search,
			role: String(filter.role),
			status: String(filter.status),
			start_date: String(filter.start_date),
			end_date: String(filter.end_date),
			page: String(page),
			limit: String(limit),
			sort: sort,
		});

		return requestApi("/orders?" + query.toString(), {
			method: "GET",
		});
	},
	getOrder(id: string) {
		return requestApi("/orders/" + encodeURI(id), {
			method: "GET",
		});
	},
	createOrder(data: Record<string, unknown>) {
		return requestApi("/orders", {
			method: "POST",
			data,
		});
	},
	updateOrder(data: Record<string, unknown>) {
		return requestApi("/orders", {
			method: "PUT",
			data,
		});
	},
};
