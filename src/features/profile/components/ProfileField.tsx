import type { ReactNode } from "react";
import { Field, FieldLabel } from "@/components/ui/field";

interface ProfileFieldProps {
	label: string;
	children: ReactNode;
}

function ProfileField({ label, children }: ProfileFieldProps) {
	return (
		<Field>
			<div className="mb-2 flex items-center justify-between">
				<FieldLabel className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
					{label}
				</FieldLabel>
			</div>
			{children}
		</Field>
	);
}

export default ProfileField;
