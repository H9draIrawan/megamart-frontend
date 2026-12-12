import ProductAllPage from "../pages/ProductAllPage";
import ProductPage from "../pages/ProductPage";
import ProductDetailPage from "../pages/ProductDetailPage";

export const productRoutes = [
	{
		index: true,
		element: <ProductPage />,
	},
	{
		path: "all",
		element: <ProductAllPage />,
	},
	{
		path: ":id",
		element: <ProductDetailPage />,
	},
];
