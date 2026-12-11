import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";

export const authRoutes = [
	{
		path: "register",
		element: <RegisterPage />,
	},
	{
		path: "login",
		element: <LoginPage />,
	},
];
