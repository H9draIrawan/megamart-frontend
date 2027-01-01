import type { Product, ProductData, ProductFilter } from "@/types/product";
import { useEffect, useState } from "react";
import { productService } from "../services/productService";

function useProducts({
	search = "",
	category = "",
	sortBy = "createdAt",
	page = 1,
	limit = 10,
	sort = "desc",
}: ProductFilter) {
	const [products, setProducts] = useState<ProductData>();
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<Error | null>(null);

	useEffect(() => {
		let isMounted = true;

		const loadProducts = async () => {
			setIsLoading(true);
			setError(null);

			try {
				const result = await productService.getAllProducts(
					search,
					{ category, sort_by: sortBy },
					page,
					limit,
					sort,
				);
				if (isMounted) setProducts(result.data);
			} catch (error) {
				if (isMounted) {
					setError(error instanceof Error ? error : new Error(String(error)));
				}
			} finally {
				if (isMounted) setIsLoading(false);
			}
		};

		void loadProducts();
		return () => {
			isMounted = false;
		};
	}, [search, category, sortBy, page, limit, sort]);

	return { products, isLoading, error };
}

function useProductById(id?: string) {
	const [product, setProduct] = useState<Product>();
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<Error | null>(null);

	useEffect(() => {
		let isMounted = true;

		if (!id) {
			setProduct(undefined);
			setError(new Error("Product ID is required."));
			setIsLoading(false);
			return () => {
				isMounted = false;
			};
		}

		const loadProduct = async () => {
			setIsLoading(true);
			setError(null);

			try {
				const result = await productService.getProduct(id);
				if (isMounted) setProduct(result.data);
			} catch (error) {
				if (isMounted) {
					setError(error instanceof Error ? error : new Error(String(error)));
				}
			} finally {
				if (isMounted) setIsLoading(false);
			}
		};

		void loadProduct();
		return () => {
			isMounted = false;
		};
	}, [id]);

	return { product, isLoading, error };
}

export default {
	useProducts,
	useProductById,
};
