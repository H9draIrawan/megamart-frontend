export interface User {
	id: string;
	username: string;
	email: string;
	phone?: string;
	avatar?: string;
	role?: "user" | "admin";
	createdAt?: string;
	updatedAt?: string;
}
