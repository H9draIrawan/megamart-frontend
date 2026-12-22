import { requestApi } from "./service";

export const productService = {
	getAllProducts(
		search: string,
		filter: Record<string, unknown>,
		page: number = 1,
		limit: number = 10,
		sort: string,
	) {
		const query = new URLSearchParams({
			search: search,
			category: String(filter.category),
			sort_by: String(filter.sort_by),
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
};
