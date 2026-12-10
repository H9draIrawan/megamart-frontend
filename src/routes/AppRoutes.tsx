import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoutes } from "./ProtectedRoutes";
import NotFound from "../pages/NotFound";
import { AuthRoutes } from "../features/auth/routes/authRoutes";

export const AppRoutes = createBrowserRouter([
	{
		index: true,
		element: <Navigate to={"/home"} replace />,
	},
	...AuthRoutes,
	{
		element: <ProtectedRoutes />,
		children: [
			{
				path: "home",
			},
			{
				path: "products",
			},
			{
				path: "carts",
			},
			{
				path: "checkout",
			},
		],
	},
	{
		path: "*",
		element: <NotFound />,
	},
]);
