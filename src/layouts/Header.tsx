import { CircleUserRound, LogOut, ShoppingBasket } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Logo from "@/assets/images/logo.png";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/stores/store";
import { resetUser } from "@/stores/userSlice";
import { authService } from "@/services/authService";

function Header() {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const logIn = useSelector((state: RootState) => state.userReducer.logIn);
	const user = useSelector((state: RootState) => state.userReducer.user);

	const handleLogout = async () => {
		await authService.logout();
		dispatch(resetUser());
	};

	console.log(user);

	return (
		<header className="border-b border-gray-200 bg-white">
			<div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 sm:gap-4">
				<img
					src={Logo}
					alt="MegaMart logo"
					className="h-10 w-10 shrink-0 object-contain"
				/>
				<Link
					to={"/home"}
					className="shrink-0 text-xl font-bold tracking-tight sm:text-2xl"
				>
					MegaMart
				</Link>

				{logIn ? (
					<div className="ml-auto flex items-center gap-2">
						<Button
							variant="ghost"
							className="ml-auto h-auto rounded-full px-2 text-xs text-gray-600 hover:bg-slate-50 sm:px-3"
							onClick={() => navigate("/settings")}
						>
							<CircleUserRound className="size-5 text-sky-500" />
							<span className="hidden sm:inline">{user.username}</span>
						</Button>

						<span aria-hidden="true" className="hidden text-gray-300 sm:inline">
							|
						</span>

						<Button
							variant="default"
							className="h-auto px-2 sm:px-3"
							onClick={() => navigate("/carts")}
						>
							<ShoppingBasket />
							<span className="hidden sm:inline">Cart</span>
						</Button>

						<span aria-hidden="true" className="hidden text-gray-300 sm:inline">
							|
						</span>

						<Button
							variant="ghost"
							className="h-auto rounded-full px-2 text-xs text-gray-600 hover:bg-slate-50 sm:px-3"
							onClick={handleLogout}
						>
							<LogOut className="size-5 text-sky-500" />
							<span className="hidden sm:inline">Logout</span>
						</Button>
					</div>
				) : (
					<Button
						variant="ghost"
						className="ml-auto h-auto rounded-full px-2 text-xs text-gray-600 hover:bg-slate-50 sm:px-3"
						onClick={() => navigate("/auth/login")}
					>
						<CircleUserRound className="size-5 text-sky-500" />
						<span className="hidden sm:inline">Sign Up/Sign In</span>
					</Button>
				)}
			</div>
		</header>
	);
}

export default Header;
