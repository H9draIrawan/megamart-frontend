import type { ReactNode } from "react";

interface DashboardMainProps {
	title: string;
	children: ReactNode;
}

function DashboardMain({ title, children }: DashboardMainProps) {
	return (
		<main className="flex-1">
			<div className="mb-3 flex items-center gap-2">
				<h1 className="text-lg font-semibold text-[#252525]">{title}</h1>
			</div>

			<section className="border border-slate-100 rounded-lg bg-white p-3 shadow-sm sm:p-4">
				{children}
			</section>
		</main>
	);
}

export default DashboardMain;
