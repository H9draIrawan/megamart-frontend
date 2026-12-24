import type { Product } from "./product";

export type Cart = {
	_id: string;
	items: {
		fk_product_id: Product;
		quantity: number;
	}[];
};
