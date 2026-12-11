import { Link, useNavigate } from "react-router-dom";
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

				<button
					className="ml-auto flex shrink-0 items-center gap-2 rounded-full px-2 py-2 text-xs font-medium text-gray-600 transition-colors hover:bg-slate-50 sm:px-3"
					onClick={() => navigate("/auth/login")}
				>
					<svg
						className="h-5 w-5 text-sky-500"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.6"
					>
						<circle cx="12" cy="8" r="4" />
						<path d="M5 21v-2a7 7 0 0 1 14 0v2" />
					</svg>
					<span className="hidden sm:inline">Sign Up/Sign In</span>
				</button>
			</div>
		</header>
	);
}

export default Header;
