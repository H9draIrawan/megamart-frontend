import type { RootState } from "@/stores/store";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export const PrivateRoutes = () => {
	const logIn = useSelector((state: RootState) => state.userReducer.logIn);
	const user = useSelector((state: RootState) => state.userReducer.user);
	if (!logIn || (logIn && user.role === "customer")) {
		return <Navigate to={"/auth/login"} replace />;
	}

	return <Outlet />;
};
