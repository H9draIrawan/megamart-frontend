import type { RootState } from "@/stores/store";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export const PublicRoutes = () => {
	const logIn = useSelector((state: RootState) => state.userReducer.logIn);
	const user = useSelector((state: RootState) => state.userReducer.user);
	if (logIn && user.role === "customer") {
		return <Navigate to={"/products"} replace />;
	} else if (logIn && user.role === "admin") {
		return <Navigate to={"/dashboard"} replace />;
	}

	return <Outlet />;
};
