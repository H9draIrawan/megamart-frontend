import { requestApi } from "./service";

export const userService = {
	getAllUsers(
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

		return requestApi("/users?" + query.toString(), {
			method: "GET",
		});
	},
	getUser(id: string) {
		return requestApi("/users/" + encodeURI(id), {
			method: "GET",
		});
	},
	createUser(data: Record<string, unknown> | FormData) {
		return requestApi("/users", {
			method: "POST",
			data,
		});
	},
	updateUser(id: string, data: Record<string, unknown>) {
		return requestApi("/users/" + encodeURI(id), {
			method: "PUT",
			data,
		});
	},
	updateUserAvatar(id: string, data: FormData) {
		return requestApi("/users/avatar/" + encodeURI(id), {
			method: "PATCH",
			data,
		});
	},
	updateUserStatus(id: string, data: Record<string, unknown>) {
		return requestApi("/users/status/" + encodeURI(id), {
			method: "PATCH",
			data,
		});
	},
};
