export type CartItem = {
	id: string;
	productId: string | number;
	name: string;
	price: number;
	quantity: number;
	image?: string;
	subtotal: number;
};

export type Cart = {
	items: CartItem[];
	total: number;
};
