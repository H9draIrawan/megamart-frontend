export type User = {
	id?: string;
	username?: string;
	email?: string;
	phone?: string;
	avatar?: string;
	role?: "customer" | "admin";
	createdAt?: Date;
	updatedAt?: Date;
};
