import AllPage from "../pages/AllPage";
import ProductPage from "../pages/ProductPage";

export const productRoutes = [
	{
		index: true,
		element: <ProductPage />,
	},
	{
		path: "all",
		element: <AllPage />,
	},
];
