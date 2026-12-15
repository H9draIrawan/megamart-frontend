import type { ReactNode } from "react";
import { Field, FieldLabel } from "@/components/ui/field";
import { cn } from "cn";

interface ProfileFieldProps {
	id: string;
	label: string;
	children: ReactNode;
	className?: string;
}

function ProfileField({ id, label, children, className }: ProfileFieldProps) {
	return (
		<Field className={cn("gap-1.5", className)}>
			<FieldLabel htmlFor={id} className="text-xs font-semibold text-slate-700">
				{label}
			</FieldLabel>
			{children}
		</Field>
	);
}

export default ProfileField;
