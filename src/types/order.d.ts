export interface Order {
	_id: string;
	transaction_details: {
		order_id: string;
		gross_amount: number;
	};
	item_details: [
		{
			id: string;
			price: number;
			quantity: number;
			name: string;
			category: string;
			merchant_name: string;
			url: string;
		},
	];
	customer_details: {
		username: string;
		email: string;
		phone?: string;
		shipping_address: {
			address: string;
			city: string;
			postal_code: string;
			country_code: string;
		};
	};
	status: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface OrderData {
	data: Order[];
	page: number;
	limit: number;
	totalCount: number;
	totalPages: number;
}
