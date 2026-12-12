import type { HTMLInputTypeAttribute } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AuthFieldProps {
	id: string;
	label: string;
	type?: HTMLInputTypeAttribute;
	name?: string;
	autoComplete?: string;
	placeholder?: string;
}

function AuthField({
	id,
	label,
	type = "text",
	name,
	autoComplete,
	placeholder,
}: AuthFieldProps) {
	return (
		<div className="space-y-2">
			<Label htmlFor={id} className="text-sm text-[#374151]">
				{label}
			</Label>
			<Input
				id={id}
				name={name}
				type={type}
				autoComplete={autoComplete}
				placeholder={placeholder}
				className="h-11 rounded-lg border-gray-500 px-3 text-sm focus-visible:border-[#5570df] focus-visible:ring-[#5570df]/20"
			/>
		</div>
	);
}

export default AuthField;
