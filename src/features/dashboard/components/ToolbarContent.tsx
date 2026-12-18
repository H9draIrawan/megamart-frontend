import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface ToolbarFilterField {
	key: string;
	label: string;
	value: string;
	type?: "text" | "select";
	placeholder?: string;
	options?: Array<{ label: string; value: string }>;
}

interface ToolbarContentProps {
	fields: ToolbarFilterField[];
	onFilterChange: (key: string, value: string) => void;
	onFilterReset: () => void;
}

function ToolbarContent({
	fields,
	onFilterChange,
	onFilterReset,
}: ToolbarContentProps) {
	return (
		<div className="flex flex-wrap items-end gap-3 border-b border-slate-200 px-5 py-3">
			{fields.map((field) => (
				<label key={field.key} className="flex min-w-32 flex-col gap-1.5">
					<span className="font-medium text-slate-600">{field.label}</span>
					{field.type === "text" ? (
						<Input
							value={field.value}
							placeholder={field.placeholder}
							onChange={(event) =>
								onFilterChange(field.key, event.target.value)
							}
							className="h-8 min-w-36"
						/>
					) : (
						<select
							value={field.value}
							onChange={(event) =>
								onFilterChange(field.key, event.target.value)
							}
							className="h-8 rounded-md border border-slate-200 bg-white px-2 outline-none focus:border-slate-400"
						>
							{field.options?.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					)}
				</label>
			))}
			<Button
				type="button"
				variant="outline"
				className="h-8"
				onClick={onFilterReset}
			>
				Reset
			</Button>
		</div>
	);
}

export default ToolbarContent;
