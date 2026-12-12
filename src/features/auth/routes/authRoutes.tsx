import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ActivationPage from "../pages/ActivationPage";
import PasswordPage from "../pages/PasswordPage";

export const authRoutes = [
	{
		path: "register",
		element: <RegisterPage />,
	},
	{
		path: "login",
		element: <LoginPage />,
	},
	{
		path: "activate",
		element: <ActivationPage />,
	},
	{
		path: "password",
		element: <PasswordPage />,
	},
];
