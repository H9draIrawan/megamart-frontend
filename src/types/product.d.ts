export interface Product {
	_id: string;
	name: string;
	sku: string;
	description: string;
	category: string;
	stock: number;
	price: number;
	discount: number;
	image?: string;
	status: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface ProductData {
	data: Product[];
	page: number;
	limit: number;
	totalCount: number;
	totalPages: number;
}

export interface ProductFilter {
	search?: string;
	category?: string;
	sortBy?: string;
	page?: number;
	limit?: number;
	sort?: string;
}
