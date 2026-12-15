import type { FormEventHandler, ReactNode } from "react";
import { KeyRound, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PasswordUpdateFormProps {
	onSubmit: FormEventHandler<HTMLFormElement>;
	children: ReactNode;
	notice?: string;
}

function PasswordUpdateForm({
	onSubmit,
	children,
	notice,
}: PasswordUpdateFormProps) {
	return (
		<section className="border border-slate-200 bg-white p-4 sm:p-6">
			<div className="flex items-start gap-3 border-b border-slate-100 pb-4">
				<div className="grid size-9 shrink-0 place-items-center rounded-lg bg-sky-50 text-sky-700">
					<ShieldCheck aria-hidden="true" className="size-5" />
				</div>
				<div>
					<h3 className="text-sm font-semibold text-slate-900">
						Update password
					</h3>
					<p className="mt-1 text-xs leading-5 text-slate-500">
						Choose a strong password you don't use elsewhere.
					</p>
				</div>
			</div>

			<form className="mt-5 max-w-lg space-y-4" onSubmit={onSubmit}>
				{children}

				<div className="flex items-center gap-2 pt-1">
					<Button
						type="submit"
						className="h-9 rounded-md bg-sky-700 px-4 text-xs text-white hover:bg-sky-800"
					>
						<KeyRound aria-hidden="true" />
						Update password
					</Button>
				</div>
				{notice && (
					<p role="status" className="text-xs text-slate-500">
						{notice}
					</p>
				)}
			</form>
		</section>
	);
}

export default PasswordUpdateForm;
