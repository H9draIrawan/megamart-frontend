import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoutes } from "./ProtectedRoutes";
import NotFound from "../pages/NotFound";
import { authRoutes } from "../features/auth/routes/authRoutes";
import { homeRoutes } from "../features/home/routes/homeRoutes";
import { productRoutes } from "../features/product/routes/productRoutes";

export const AppRoutes = createBrowserRouter([
	{
		index: true,
		element: <Navigate to={"/home"} replace />,
	},
	{
		path: "auth",
		children: [...authRoutes],
	},
	{
		path: "home",
		children: [...homeRoutes],
	},
	{
		element: <ProtectedRoutes />,
		children: [
			{
				path: "products",
				children: [...productRoutes],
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
