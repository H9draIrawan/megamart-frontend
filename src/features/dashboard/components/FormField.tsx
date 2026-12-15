import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Label } from "@/components/ui/label";

interface FormFieldProps {
	id: string;
	label: string;
	children: ReactNode;
	icon?: LucideIcon;
}

function FormField({ id, label, children, icon: Icon }: FormFieldProps) {
	return (
		<div className="space-y-1">
			<Label
				htmlFor={id}
				className="block text-[10px] font-medium text-slate-500"
			>
				{label}
			</Label>
			<div className={Icon ? "relative" : undefined}>
				{Icon && (
					<Icon
						aria-hidden="true"
						className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-slate-400"
					/>
				)}
				{children}
			</div>
		</div>
	);
}

export default FormField;
