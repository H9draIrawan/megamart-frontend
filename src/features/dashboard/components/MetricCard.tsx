import { Card } from "@/components/ui/card";

interface MetricCardProps {
	label: string;
	value: string;
	change: string;
	blue: boolean;
}

function MetricCard({ label, value, change, blue }: MetricCardProps) {
	return (
		<Card
			className={`relative h-15.5 gap-0 overflow-hidden rounded-[13px] border-0 px-2.75 py-2.5 text-white shadow-none sm:h-14.25 lg:h-17.5 lg:px-3.75 lg:py-3 ${blue ? "bg-linear-to-br from-[#329cff] to-[#1879ff]" : "bg-[#202020]"}`}
		>
			<div className="text-[8px] opacity-90">{label}</div>
			<span className="absolute right-2.5 top-2.5 grid h-4.25 w-4.25 place-items-center rounded-full bg-white/15 text-[10px]">
				⌁
			</span>
			<div className="mt-0.75 text-[16px] font-semibold tracking-[-0.5px] lg:text-[20px]">
				{value}
			</div>
			<div className="absolute bottom-3.5 right-2.5 text-[8px] opacity-90">
				{change}
			</div>
		</Card>
	);
}

export default MetricCard;
