import type { RootState } from "@/stores/store";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoutes = () => {
	const logIn = useSelector((state: RootState) => state.userReducer.logIn);
	if (!logIn) {
		return <Navigate to={"/home"} replace />;
	}

	return <Outlet />;
};
