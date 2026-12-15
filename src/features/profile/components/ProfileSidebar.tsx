import { Button } from "@/components/ui/button";

function ProfileSidebar() {
	const settingsMenu = ["Profile"];
	return (
		<aside className="border-b border-slate-200 py-4 md:border-r md:border-b-0 md:px-3">
			<nav
				aria-label="Account settings"
				className="flex overflow-x-auto md:block"
			>
				{settingsMenu.map((item, index) => (
					<Button
						variant="ghost"
						type="button"
						key={item}
						className={`h-auto shrink-0 justify-start rounded-md px-4 py-2 text-[13px] md:flex md:w-full ${
							index === 0
								? "font-medium text-sky-700 hover:text-sky-700"
								: "text-slate-700 hover:text-sky-700"
						}`}
					>
						{item}
					</Button>
				))}
			</nav>
		</aside>
	);
}

export default ProfileSidebar;
