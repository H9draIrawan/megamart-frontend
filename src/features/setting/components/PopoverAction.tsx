import { useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Popover,
	PopoverContent,
	PopoverDescription,
	PopoverHeader,
	PopoverTitle,
	PopoverTrigger,
} from "@/components/ui/popover";

interface PopoverActionProps {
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

function PopoverAction({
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
}: PopoverActionProps) {
	const [isPopoverOpen, setIsPopoverOpen] = useState(false);

	function handleConfirm() {
		setIsPopoverOpen(false);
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
					<Popover
						open={isPopoverOpen}
						onOpenChange={(open) => {
							setIsPopoverOpen(open);
							if (open) onOpen?.();
						}}
					>
						<PopoverTrigger
							render={
								<Button
									type="button"
									variant="destructive"
									className="h-9 shrink-0 rounded-md px-4 text-xs"
								>
									{actionLabel}
								</Button>
							}
						/>
						<PopoverContent
							align="end"
							sideOffset={8}
							className="w-[min(24rem,calc(100vw-2rem))] p-4"
						>
							<PopoverHeader>
								<PopoverTitle className="flex items-center gap-2 text-base">
									<Icon aria-hidden="true" className="size-5 text-rose-700" />
									{confirmTitle}
								</PopoverTitle>
								<PopoverDescription className="mt-2 text-sm leading-6 text-slate-600">
									{confirmDescription}
								</PopoverDescription>
							</PopoverHeader>
							<div className="mt-2 flex justify-end gap-2">
								<Button
									type="button"
									variant="outline"
									className="h-9 rounded-md px-4 text-xs"
									onClick={() => setIsPopoverOpen(false)}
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
						</PopoverContent>
					</Popover>
				</div>
				{notice && (
					<p role="status" className="mt-3 text-xs text-rose-800">
						{notice}
					</p>
				)}
			</section>
		</>
	);
}

export default PopoverAction;
