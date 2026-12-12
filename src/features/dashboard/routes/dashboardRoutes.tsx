import OverviewPage from "../pages/OverviewPage";
import ReadUserPage from "../pages/ReadUserPage";
import ReadOrderPage from "../pages/ReadOrderPage";
import ReadProductPage from "../pages/ReadProductPage";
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
			},
			{
				path: "update",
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
			},
			{
				path: "update",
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
				path: "create",
			},
			{
				path: "update",
			},
		],
	},
];
