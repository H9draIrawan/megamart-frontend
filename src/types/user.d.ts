export type User = {
	_id?: string;
	username?: string;
	email?: string;
	phone?: string;
	address?: string;
	city?: string;
	postal_code?: string;
	country_code?: string;
	avatar?: string;
	role?: string;
	status?: string;
	createdAt?: Date;
	updatedAt?: Date;
};

export type UserFilter = {
	search?: string;
	role?: string;
	status?: string;
	page: number;
	limit: number;
	sort: string;
};
