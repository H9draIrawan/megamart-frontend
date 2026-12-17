import { cartRoutes } from "@/features/cart/routes/cartRoutes";
import { dashboardRoutes } from "@/features/dashboard/routes/dashboardRoutes";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { authRoutes } from "../features/auth/routes/authRoutes";
import { homeRoutes } from "../features/home/routes/homeRoutes";
import { productRoutes } from "../features/product/routes/productRoutes";
import NotFound from "../pages/NotFound";
import { BootstrapRoutes } from "./BootstrapRoutes";
import { ProtectedRoutes } from "./ProtectedRoutes";
import { PublicRoutes } from "./PublicRoutes";
import { settingRoutes } from "@/features/setting/routes/settingRoutes";
import { PrivateRoutes } from "./PrivateRoutes";

export const AppRoutes = createBrowserRouter([
	{
		element: <BootstrapRoutes />,
		children: [
			{
				index: true,
				element: <Navigate to={"/home"} replace />,
			},
			{
				element: <PublicRoutes />,
				children: [
					{
						path: "auth",
						children: [...authRoutes],
					},
					{
						path: "home",
						children: [...homeRoutes],
					},
				],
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
						children: [...cartRoutes],
					},
					{
						path: "settings",
						children: [...settingRoutes],
					},
				],
			},
			{
				path: "dashboard",
				element: <PrivateRoutes />,
				children: [...dashboardRoutes],
			},
			{
				path: "*",
				element: <NotFound />,
			},
		],
	},
]);
