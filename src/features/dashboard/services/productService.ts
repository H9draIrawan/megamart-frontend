import { requestApi } from "./service";

export const productService = {
	getAllProducts(
		search: string,
		filter: Record<string, unknown>,
		page: number,
		limit: number,
		sort: string,
	) {
		const query = new URLSearchParams({
			search: search,
			category: String(filter.category),
			status: String(filter.status),
			sort_by: String(filter.sort_by),
			start_date: String(filter.start_date),
			end_date: String(filter.end_date),
			page: String(page),
			limit: String(limit),
			sort: sort,
		});

		return requestApi("/products?" + query.toString(), {
			method: "GET",
		});
	},
	getProduct(id: string) {
		return requestApi("/products/" + encodeURI(id), {
			method: "GET",
		});
	},
	createProduct(data: Record<string, unknown> | FormData) {
		return requestApi("/products", {
			method: "POST",
			data,
		});
	},
	updateProduct(id: string, data: Record<string, unknown>) {
		return requestApi("/products/" + encodeURI(id), {
			method: "PUT",
			data,
		});
	},
	updateProductImage(id: string, data: FormData) {
		return requestApi("/users/avatar/" + encodeURI(id), {
			method: "PATCH",
			data,
		});
	},
};
