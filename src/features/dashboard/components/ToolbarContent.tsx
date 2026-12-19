import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export interface ToolbarFilterField {
	key: string;
	label: string;
	value: string;
	type?: "date" | "select";
	placeholder?: string;
	options?: Array<{ label: string; value: string }>;
}

interface ToolbarContentProps {
	fields: ToolbarFilterField[];
	onFilterReset: () => void;
	onFilterSubmit: (value: Record<string, unknown>) => void;
}

function ToolbarContent({
	fields,
	onFilterReset,
	onFilterSubmit,
}: ToolbarContentProps) {
	const [filter, setFilter] = useState({});

	return (
		<form
			key={JSON.stringify(fields.map(({ key, value }) => [key, value]))}
			className="flex flex-wrap items-end gap-3 border-b border-slate-200 px-5 py-3"
			onSubmit={(event) => {
				event.preventDefault();
				onFilterSubmit(filter);
			}}
		>
			{fields.map((field) => (
				<label key={field.key} className="flex min-w-32 flex-col gap-1.5">
					<span className="font-medium text-slate-600">{field.label}</span>
					{field.type === "date" ? (
						<Input
							name={field.key}
							type={field.type}
							defaultValue={field.value}
							placeholder={field.placeholder}
							onChange={(event) => {
								setFilter((current) => ({
									...current,
									[field.key]: event.target.value,
								}));
							}}
						/>
					) : (
						<select
							name={field.key}
							defaultValue={field.value}
							className="h-8 rounded-md border border-slate-200 bg-white px-2 outline-none focus:border-slate-400"
							onChange={(event) => {
								setFilter((current) => ({
									...current,
									[field.key]: event.target.value,
								}));
							}}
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
			<Button type="submit" variant="outline" className="h-8">
				Apply
			</Button>
			<Button
				type="button"
				variant="outline"
				className="h-8"
				onClick={onFilterReset}
			>
				Reset
			</Button>
		</form>
	);
}

export default ToolbarContent;
