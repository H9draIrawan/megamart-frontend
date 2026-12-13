import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ActivatePage from "../pages/ActivatePage";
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
		element: <ActivatePage />,
	},
	{
		path: "password",
		element: <PasswordPage />,
	},
];
