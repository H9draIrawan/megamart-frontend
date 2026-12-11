import MetricCard from "./MetricCard";

interface Metric {
	label: string;
	value: string;
	change: string;
	blue: boolean;
}

interface MetricSectionProps {
	metrics: Metric[];
}

function MetricSection({ metrics }: MetricSectionProps) {
	return (
		<section className="flex flex-col gap-2" aria-label="Overview metrics">
			<div className="grid grid-cols-2 gap-1.75 sm:grid-cols-4">
				{metrics.map((metric) => (
					<MetricCard key={metric.label} {...metric} />
				))}
			</div>
		</section>
	);
}

export default MetricSection;
