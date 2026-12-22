export interface ToolbarFilterField {
	key: string;
	label: string;
	value: string;
	placeholder?: string;
	options?: Array<{ label: string; value: string }>;
}

interface ToolbarSelectProps {
	field: ToolbarFilterField;
	onFilterChange: (key: string, value: string) => void;
}

function ToolbarSelect({ field, onFilterChange }: ToolbarSelectProps) {
	return (
		<select
			name={field.key}
			value={field.value}
			className="h-10 rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 focus-visible:border-sky-400 focus-visible:ring-0"
			onChange={(event) => onFilterChange(field.key, event.target.value)}
		>
			{field.options?.map((option) => (
				<option key={option.value} value={option.value}>
					{option.label}
				</option>
			))}
		</select>
	);
}

export default ToolbarSelect;
