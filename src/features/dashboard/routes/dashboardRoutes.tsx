import OverviewPage from "../pages/OverviewPage";
import ReadDetailOrderPage from "../pages/ReadDetailOrderPage";
import ReadOrderPage from "../pages/ReadOrderPage";
import ReadProductPage from "../pages/ReadProductPage";
import ReadUserPage from "../pages/ReadUserPage";
import { Navigate } from "react-router-dom";
import CreateUserPage from "../pages/CreateUserPage";
import CreateProductPage from "../pages/CreateProductPage";
import UpdateUserPage from "../pages/UpdateUserPage";
import UpdateProductPage from "../pages/UpdateProductPage";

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
		children: [
			{
				index: true,
				element: <Navigate to={"read"} />,
			},
			{
				path: "read",
				element: <ReadUserPage />,
			},
			{
				path: "create",
				element: <CreateUserPage />,
			},
			{
				path: "update",
				element: <UpdateUserPage />,
			},
		],
	},
	{
		path: "products",
		children: [
			{
				index: true,
				element: <Navigate to={"read"} />,
			},
			{
				path: "read",
				element: <ReadProductPage />,
			},
			{
				path: "create",
				element: <CreateProductPage />,
			},
			{
				path: "update",
				element: <UpdateProductPage />,
			},
		],
	},
	{
		path: "orders",
		children: [
			{
				index: true,
				element: <Navigate to={"read"} />,
			},
			{
				path: "read",
				element: <ReadOrderPage />,
			},
			{
				path: "read/:id",
				element: <ReadDetailOrderPage />,
			},
		],
	},
];
