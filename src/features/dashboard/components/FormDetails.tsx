import type { FormEventHandler, ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface FormDetailsProps {
	children: ReactNode;
	submitLabel: string;
	onSubmit?: FormEventHandler<HTMLFormElement>;
}

function FormDetails({
	children,
	submitLabel,
	onSubmit = (event) => event.preventDefault(),
}: FormDetailsProps) {
	return (
		<form
			className="space-y-3 px-1 pb-1 pt-4 sm:px-2"
			onSubmit={onSubmit}
		>
			{children}
			<div className="flex justify-end pt-1 sm:justify-start">
				<Button
					type="submit"
					className="h-8 rounded-full bg-blue-600 px-5 text-[10px] font-medium text-white hover:bg-blue-700"
				>
					{submitLabel}
				</Button>
			</div>
		</form>
	);
}

export default FormDetails;
