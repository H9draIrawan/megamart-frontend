import useAuth from "@/hooks/use-auth";
import { LoaderCircle } from "lucide-react";
import { Navigate, Outlet } from "react-router-dom";

export const BootstrapRoutes = () => {
	const { isLoading, error } = useAuth();
	if (isLoading) {
		return (
			<div
				className="flex min-h-screen items-center justify-center"
				role="status"
				aria-label="Loading"
			>
				<LoaderCircle className="h-10 w-10 animate-spin text-blue-600" />
			</div>
		);
	}
	// if (error) {
	// 	return <Navigate to={"/home"} replace />;
	// }

	return <Outlet />;
};
