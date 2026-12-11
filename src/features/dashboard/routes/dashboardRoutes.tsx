import OverviewPage from "../pages/OverviewPage";
import UserPage from "../pages/UserPage";
import OrderPage from "../pages/OrderPage";
import ProductPage from "../pages/ProductPage";

export const dashboardRoutes = [
	{
		index: true,
		element: <OverviewPage />,
	},
	{
		path: "users",
		element: <UserPage />,
	},
	{
		path: "products",
		element: <ProductPage />,
	},
	{
		path: "orders",
		Element: <OrderPage />,
	},
];
