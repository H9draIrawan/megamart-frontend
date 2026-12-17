import type { UserFilter } from "@/types/user";
import { requestApi } from "./service";

export const userService = {
	getAllUsers(filter: UserFilter) {
		const query = new URLSearchParams({
			search: String(filter.search),
			role: String(filter.role),
			status: String(filter.status),
			page: String(filter.page),
			limit: String(filter.limit),
			sort: String(filter.sort),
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
	createUser(data: Record<string, unknown>) {
		return requestApi("/users", {
			method: "POST",
			data,
		});
	},
	updateUser(data: Record<string, unknown>) {
		return requestApi("/users", {
			method: "PUT",
			data,
		});
	},
};
