import { requestApi } from "./service";

export const userService = {
	getUserByMe() {
		return requestApi("/users/me", {
			method: "GET",
		});
	},
};
