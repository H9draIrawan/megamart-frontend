export interface User {
	_id: string;
	username: string;
	email: string;
	phone?: string;
	address?: string;
	city?: string;
	postal_code?: string;
	country_code?: string;
	avatar?: string;
	role: string;
	status: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface UserData {
	data: User[];
	page: number;
	limit: number;
	totalCount: number;
	totalPages: number;
}
