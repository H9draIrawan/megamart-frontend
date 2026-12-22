export type Cart = {
	_id: string;
	items: [
		{
			fk_product_id: string;
			quantity: number;
			subtotal: number;
		},
	];
	total: number;
};
