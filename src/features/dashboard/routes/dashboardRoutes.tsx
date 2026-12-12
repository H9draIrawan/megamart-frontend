import OverviewPage from "../pages/OverviewPage";
import UserPage from "../pages/UserPage";
import OrderPage from "../pages/OrderPage";
import ProductPage from "../pages/ProductPage";
import { Navigate } from "react-router-dom";

export const dashboardRoutes = [
	{
		index: true,
		element: <Navigate to={"overview"} />,
	},
	{
		path: "overview",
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
		element: <OrderPage />,
	},
];
