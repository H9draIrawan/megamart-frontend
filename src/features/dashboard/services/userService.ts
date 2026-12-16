import { requestApi } from "./service";

export const userService = {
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
