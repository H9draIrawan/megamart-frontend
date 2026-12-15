import type { RootState } from "@/stores/store";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export const PublicRoutes = () => {
	const logIn = useSelector((state: RootState) => state.userReducer.logIn);
	if (logIn) {
		return <Navigate to={"/products"} replace />;
	}

	return <Outlet />;
};
