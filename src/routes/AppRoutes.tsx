import { createBrowserRouter } from "react-router-dom";
import { ProtectedRoutes } from "./ProtectedRoutes";
import NotFound from "../pages/NotFound";

export const AppRoutes = createBrowserRouter([
	{
		index: true,
	},
	{
		element: <ProtectedRoutes />,
		children: [
			{
				path: "auth",
			},
		],
	},
	{
		path: "*",
		element: <NotFound />,
	},
]);
