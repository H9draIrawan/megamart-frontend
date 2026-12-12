import ProductCard, { type Product } from "./ProductCard";

type ProductGridProps = {
	products: Product[];
};

function ProductGrid({ products }: ProductGridProps) {
	return (
		<div
			id="products"
			className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
		>
			{products.map((product) => (
				<ProductCard key={product.name} product={product} />
			))}
		</div>
	);
}

export default ProductGrid;
