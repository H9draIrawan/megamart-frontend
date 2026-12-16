import { userService } from "@/services/userService";
import { loadedUser } from "@/stores/userSlice";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

function useAuth() {
	const dispatch = useDispatch();
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		let isMounted = true;

		const loadUser = async () => {
			try {
				const result = await userService.getUserByMe();
				if (isMounted) dispatch(loadedUser(result?.data));
			} finally {
				if (isMounted) setIsLoading(false);
			}
		};

		void loadUser();
		return () => {
			isMounted = false;
		};
	}, [dispatch]);

	return { isLoading };
}

export default useAuth;
