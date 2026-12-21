import type { HTMLInputTypeAttribute, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type {
	ControllerRenderProps,
	FieldPathByValue,
	FieldValues,
} from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface FormFieldProps<
	TFieldValues extends FieldValues,
	TName extends FieldPathByValue<TFieldValues, unknown>,
> {
	id: string;
	label: string;
	icon?: LucideIcon;
	type?: HTMLInputTypeAttribute;
	name?: string;
	placeholder?: string;
	field?: ControllerRenderProps<TFieldValues, TName>;
	error?: string;
	textarea?: boolean;
	children?: ReactNode;
}

function FormField<
	TFieldValues extends FieldValues,
	TName extends FieldPathByValue<TFieldValues, unknown>,
>({
	id,
	label,
	icon: Icon,
	type = "text",
	name,
	placeholder,
	field,
	error,
	textarea = false,
	children,
}: FormFieldProps<TFieldValues, TName>) {
	return (
		<div className="space-y-2">
			<Label htmlFor={id} className="block text-sm text-[#374151]">
				{label}
			</Label>
			<div className={Icon ? "relative" : undefined}>
				{Icon && (
					<Icon
						aria-hidden="true"
						className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
					/>
				)}

				{children ??
					(textarea ? (
						<Textarea
							id={id}
							name={name ?? field?.name}
							placeholder={placeholder}
							aria-invalid={Boolean(error)}
							value={field?.value}
							onChange={field?.onChange}
							onBlur={field?.onBlur}
							ref={field?.ref}
							className="min-h-20 resize-y rounded-lg border-slate-200 text-sm shadow-none placeholder:text-slate-400"
						/>
					) : (
						<Input
							id={id}
							name={name ?? field?.name}
							type={type}
							placeholder={placeholder}
							aria-invalid={Boolean(error)}
							value={field?.value}
							onChange={field?.onChange}
							onBlur={field?.onBlur}
							ref={field?.ref}
							className="h-9 rounded-lg border-slate-200 pl-8 text-sm shadow-none placeholder:text-slate-400"
						/>
					))}
			</div>
			{error && (
				<p role="alert" className="text-sm text-red-600">
					{error}
				</p>
			)}
		</div>
	);
}

export default FormField;
