import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ChooseUserPage from "../pages/ChooseUserPage";
import ChangePasswordPage from "../pages/ChangePasswordPage";
import VerificationPage from "../pages/VerificationPage";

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
		path: "choose-user",
		element: <ChooseUserPage />,
	},
	{
		path: "verification",
		element: <VerificationPage />,
	},
	{
		path: "change-password",
		element: <ChangePasswordPage />,
	},
];
