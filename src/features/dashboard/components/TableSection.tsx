import type { ReactNode } from "react";

interface TableSectionProps {
	title: string;
	children: ReactNode;
}

function TableSection({ title, children }: TableSectionProps) {
	return (
		<section className="overflow-hidden rounded-[10px] bg-white">
			<div className="px-5 pt-5 pb-3">
				<h1 className="text-[13px] font-semibold text-slate-900">{title}</h1>
			</div>
			{children}
		</section>
	);
}

export default TableSection;
