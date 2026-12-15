import { useId, useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SecurityActionProps {
	title: string;
	description: string;
	actionLabel: string;
	confirmTitle: string;
	confirmDescription: ReactNode;
	confirmLabel: string;
	icon: LucideIcon;
	notice?: string;
	onOpen?: () => void;
	onConfirm: () => void;
}

function SecurityAction({
	title,
	description,
	actionLabel,
	confirmTitle,
	confirmDescription,
	confirmLabel,
	icon: Icon,
	notice,
	onOpen,
	onConfirm,
}: SecurityActionProps) {
	const [isDialogOpen, setIsDialogOpen] = useState(false);
	const titleId = useId();

	function handleConfirm() {
		setIsDialogOpen(false);
		onConfirm();
	}

	return (
		<>
			<section className="border border-rose-200 bg-rose-50/40 p-4 sm:p-6">
				<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-start gap-3">
						<div className="grid size-9 shrink-0 place-items-center rounded-lg bg-rose-100 text-rose-700">
							<Icon aria-hidden="true" className="size-5" />
						</div>
						<div>
							<h3 className="text-sm font-semibold text-slate-900">{title}</h3>
							<p className="mt-1 max-w-lg text-xs leading-5 text-slate-600">
								{description}
							</p>
						</div>
					</div>
					<Button
						type="button"
						variant="destructive"
						className="h-9 shrink-0 rounded-md px-4 text-xs"
						onClick={() => {
							onOpen?.();
							setIsDialogOpen(true);
						}}
					>
						{actionLabel}
					</Button>
				</div>
				{notice && (
					<p role="status" className="mt-3 text-xs text-rose-800">
						{notice}
					</p>
				)}
			</section>

			{isDialogOpen && (
				<div
					className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4"
					role="presentation"
					onMouseDown={(event) => {
						if (event.target === event.currentTarget) {
							setIsDialogOpen(false);
						}
					}}
				>
					<div
						aria-labelledby={titleId}
						aria-modal="true"
						className="w-full max-w-md border border-slate-200 bg-white p-5 shadow-xl sm:p-6"
						role="dialog"
					>
						<div className="flex items-start gap-3">
							<div className="grid size-9 shrink-0 place-items-center rounded-lg bg-rose-100 text-rose-700">
								<Icon aria-hidden="true" className="size-5" />
							</div>
							<div>
								<h2 id={titleId} className="text-base font-semibold">
									{confirmTitle}
								</h2>
								<div className="mt-2 text-sm leading-6 text-slate-600">
									{confirmDescription}
								</div>
							</div>
						</div>
						<div className="mt-6 flex justify-end gap-2">
							<Button
								type="button"
								variant="outline"
								className="h-9 rounded-md px-4 text-xs"
								onClick={() => setIsDialogOpen(false)}
							>
								Cancel
							</Button>
							<Button
								type="button"
								variant="destructive"
								className="h-9 rounded-md px-4 text-xs"
								onClick={handleConfirm}
							>
								{confirmLabel}
							</Button>
						</div>
					</div>
				</div>
			)}
		</>
	);
}

export default SecurityAction;
