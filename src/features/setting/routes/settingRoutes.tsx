import { Navigate } from "react-router-dom";
import ProfilePage from "../pages/ProfilePage";
import SecurityPage from "../pages/SecurityPage";

export const settingRoutes = [
	{
		index: true,
		element: <Navigate to={"profile"} />,
	},
	{
		path: "profile",
		element: <ProfilePage />,
	},
	{
		path: "security",
		element: <SecurityPage />,
	},
];
