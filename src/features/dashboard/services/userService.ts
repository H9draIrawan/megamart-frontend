import { requestApi } from "./service";

export const userService = {
	getAllUsers() {
		return requestApi("/users", {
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
