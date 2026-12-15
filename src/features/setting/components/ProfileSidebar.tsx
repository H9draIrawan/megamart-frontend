import { NavLink } from "react-router-dom";

function ProfileSidebar() {
	const settingsMenu = [
		{ label: "Profile", path: "profile" },
		{ label: "Security", path: "security" },
	];
	return (
		<aside className="border-b border-slate-200 py-4 md:border-r md:border-b-0 md:px-3">
			<nav
				aria-label="Account settings"
				className="flex overflow-x-auto md:block"
			>
				{settingsMenu.map(({ label, path }) => (
					<NavLink
						end
						to={`/settings/${path}`}
						key={path}
						className={({ isActive }) =>
							`h-auto shrink-0 justify-start rounded-md px-4 py-2 text-[13px] md:flex md:w-full ${
								isActive
									? "font-medium text-sky-700 hover:text-sky-700"
									: "text-slate-700 hover:text-sky-700"
							}`
						}
					>
						{label}
					</NavLink>
				))}
			</nav>
		</aside>
	);
}

export default ProfileSidebar;
