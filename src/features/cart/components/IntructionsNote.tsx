import { MessageSquareText } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type InstructionsNoteProps = {
	value: string;
	onChange: (value: string) => void;
};

function IntructionsNote({ value, onChange }: InstructionsNoteProps) {
	return (
		<div className="rounded-xl border border-[#dfe4ec] bg-white p-4">
			<div className="flex items-center gap-2 text-[14px] font-semibold">
				<MessageSquareText className="h-4.5 w-4.5" />
				Instructions
			</div>
			<Label
				className="mt-5 block text-[12px] font-semibold"
				htmlFor="order-note"
			>
				Add a note to your order (optional)
			</Label>
			<Textarea
				id="order-note"
				value={value}
				onChange={(event) => onChange(event.target.value)}
				className="mt-2 h-25.5 w-full resize-none rounded-md border border-[#edf0f4] bg-[#fafbfc] px-3 py-3 text-[12px] outline-none placeholder:text-[#a3aabd] focus:border-[#cfd7e6]"
				placeholder="Any special requests, gift messages, or packaging instructions..."
			/>
			<p className="mt-1.5 text-[10px] text-[#98a2b3]">
				Examples: "Please gift wrap this item", "This is a gift for my mother",
				"Handle with extra care"
			</p>
		</div>
	);
}

export default IntructionsNote;
