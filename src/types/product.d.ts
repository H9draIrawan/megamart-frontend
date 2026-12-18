export type Product = {
	_id: string;
	name: string;
	description: string;
	category: string;
	stock: number;
	price: number;
	discount: number;
	image?: string;
	status: string;
	createdAt?: Date;
	updatedAt?: Date;
};
