import type { HTMLInputTypeAttribute } from "react";
import type {
	ControllerRenderProps,
	FieldPathByValue,
	FieldValues,
} from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AuthFieldProps<
	TFieldValues extends FieldValues,
	TName extends FieldPathByValue<TFieldValues, string>,
> {
	id: string;
	label: string;
	type?: HTMLInputTypeAttribute;
	name?: string;
	autoComplete?: string;
	placeholder?: string;
	field?: ControllerRenderProps<TFieldValues, TName>;
	error?: string;
}

function AuthField<
	TFieldValues extends FieldValues,
	TName extends FieldPathByValue<TFieldValues, string>,
>({
	id,
	label,
	type = "text",
	name,
	placeholder,
	field,
	error,
}: AuthFieldProps<TFieldValues, TName>) {
	return (
		<div className="space-y-2">
			<Label htmlFor={id} className="text-sm text-[#374151]">
				{label}
			</Label>
			<Input
				id={id}
				name={name}
				type={type}
				placeholder={placeholder}
				aria-invalid={Boolean(error)}
				value={field?.value}
				onChange={field?.onChange}
				onBlur={field?.onBlur}
				ref={field?.ref}
				className="h-11 rounded-lg border-gray-500 px-3 text-sm focus-visible:border-[#5570df] focus-visible:ring-[#5570df]/20"
			/>
			{error && (
				<p role="alert" className="text-sm text-red-600">
					{error}
				</p>
			)}
		</div>
	);
}

export default AuthField;
