import { requestApi } from "./service";

export const authService = {
	logout(): Promise<void> {
		return requestApi("/auth/logout", { method: "POST" });
	},
};
