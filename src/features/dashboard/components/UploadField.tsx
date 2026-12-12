import { useState } from "react";
import { Upload } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface UploadFieldProps {
	id: string;
	name: string;
	label: string;
	accept: string;
	helperText: string;
	dropzoneClassName?: string;
}

function UploadField({
	id,
	name,
	label,
	accept,
	helperText,
	dropzoneClassName = "",
}: UploadFieldProps) {
	const [fileName, setFileName] = useState("");

	return (
		<div className="space-y-1">
			<Label
				htmlFor={id}
				className="block text-[9px] font-medium text-slate-500"
			>
				{label}
			</Label>
			<Label
				htmlFor={id}
				className={`flex min-h-20 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-200 bg-slate-50/50 px-4 py-4 text-center transition hover:border-blue-300 hover:bg-blue-50/40 ${dropzoneClassName}`}
			>
				<span className="grid size-7 place-items-center rounded-full bg-blue-50 text-blue-600">
					<Upload aria-hidden="true" size={14} />
				</span>
				<span className="text-[10px] text-slate-600">
					{fileName || "Tap to upload file"}
				</span>
				<span className="text-[9px] text-slate-400">{helperText}</span>
			</Label>
			<Input
				id={id}
				name={name}
				type="file"
				accept={accept}
				className="sr-only"
				onChange={(event) => {
					setFileName(event.currentTarget.files?.[0]?.name ?? "");
				}}
			/>
		</div>
	);
}

export default UploadField;
