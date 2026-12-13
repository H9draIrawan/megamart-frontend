import { CircleUserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Logo from "@/assets/images/logo.png";

function Header() {
	const navigate = useNavigate();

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

				<Button
					variant="ghost"
					className="ml-auto h-auto rounded-full px-2 text-xs text-gray-600 hover:bg-slate-50 sm:px-3"
					onClick={() => navigate("/auth/login")}
				>
					<CircleUserRound className="size-5 text-sky-500" />
					<span className="hidden sm:inline">Sign Up/Sign In</span>
				</Button>
			</div>
		</header>
	);
}

export default Header;
