import { requestApi } from "./service";

export const authService = {
	register(data: Record<string, unknown>) {
		return requestApi("/register", {
			method: "POST",
			data,
		});
	},

	login(data: Record<string, unknown>) {
		return requestApi("/login", {
			method: "POST",
			data,
		});
	},

	logout(): Promise<void> {
		return requestApi("/logout", { method: "POST" });
	},

	resendOtp(data: Record<string, unknown>) {
		return requestApi("/resend-otp", {
			method: "POST",
			data,
		});
	},

	verifyOtp(data: Record<string, unknown>) {
		return requestApi("/verify-otp", {
			method: "POST",
			data,
		});
	},

	changePassword(data: Record<string, unknown>) {
		return requestApi("/change-password", {
			method: "POST",
			data,
		});
	},
};
