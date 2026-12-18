import {
	useEffect,
	useRef,
	useState,
	type ChangeEvent,
	type DragEvent,
	type KeyboardEvent,
} from "react";
import { ImagePlus, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface UploadFieldProps {
	id: string;
	name: string;
	label: string;
	helperText?: string;
	accept?: string;
}

function UploadField({
	id,
	name,
	label,
	helperText,
	accept = "image/png,image/jpeg,image/webp",
}: UploadFieldProps) {
	const [fileName, setFileName] = useState("");
	const [previewUrl, setPreviewUrl] = useState("");
	const [isDragging, setIsDragging] = useState(false);
	const [error, setError] = useState("");
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		return () => {
			if (previewUrl) URL.revokeObjectURL(previewUrl);
		};
	}, [previewUrl]);

	const setFile = (file?: File) => {
		if (!file) return;

		if (!file.type.startsWith("image/")) {
			setError("Please choose an image file.");
			return;
		}

		if (file.size > 2 * 1024 * 1024) {
			setError("The image must be smaller than 2 MB.");
			return;
		}

		if (previewUrl) URL.revokeObjectURL(previewUrl);
		setError("");
		setFileName(file.name);
		setPreviewUrl(URL.createObjectURL(file));
	};

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setFile(event.currentTarget.files?.[0]);
	};

	const handleDrop = (event: DragEvent<HTMLDivElement>) => {
		event.preventDefault();
		setIsDragging(false);
		const file = event.dataTransfer.files?.[0];
		if (file && inputRef.current) {
			const transfer = new DataTransfer();
			transfer.items.add(file);
			inputRef.current.files = transfer.files;
		}
		setFile(file);
	};

	const handleRemove = () => {
		if (previewUrl) URL.revokeObjectURL(previewUrl);
		setPreviewUrl("");
		setFileName("");
		setError("");
		if (inputRef.current) inputRef.current.value = "";
	};

	const openFilePicker = () => inputRef.current?.click();

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			openFilePicker();
		}
	};

	return (
		<div className="space-y-2">
			<Label htmlFor={id} className="block text-sm text-[#374151]">
				{label}
			</Label>

			<Input
				ref={inputRef}
				id={id}
				name={name}
				type="file"
				accept={accept}
				className="hidden"
				onChange={handleChange}
			/>

			{previewUrl ? (
				<div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50/60 p-2.5">
					<img
						src={previewUrl}
						alt="Product image preview"
						className="size-16 shrink-0 rounded-md border border-slate-100 bg-white object-cover"
					/>
					<div className="min-w-0 flex-1">
						<p className="truncate text-xs font-medium text-slate-700">
							{fileName}
						</p>
						<p className="mt-0.5 text-[11px] text-emerald-600">Image ready</p>
						<div className="mt-1.5 flex gap-1.5">
							<Button
								type="button"
								variant="outline"
								size="sm"
								className="h-7 rounded-md px-2.5 text-[11px]"
								onClick={openFilePicker}
							>
								<Upload className="size-3" />
								Replace
							</Button>
							<Button
								type="button"
								variant="ghost"
								size="sm"
								className="h-7 rounded-md px-2 text-[11px] text-slate-500"
								onClick={handleRemove}
							>
								<X className="size-3" />
								Remove
							</Button>
						</div>
					</div>
				</div>
			) : (
				<div
					role="button"
					tabIndex={0}
					onClick={openFilePicker}
					onKeyDown={handleKeyDown}
					onDragEnter={(event) => {
						event.preventDefault();
						setIsDragging(true);
					}}
					onDragOver={(event) => event.preventDefault()}
					onDragLeave={() => setIsDragging(false)}
					onDrop={handleDrop}
					className={`flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed px-4 py-3 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 ${
						isDragging
							? "border-blue-400 bg-blue-50"
							: "border-slate-200 bg-slate-50/50 hover:border-blue-300 hover:bg-blue-50/40"
					}`}
				>
					<span className="grid size-8 place-items-center rounded-full bg-blue-50 text-blue-600">
						<ImagePlus aria-hidden="true" size={16} />
					</span>
					<p className="mt-1.5 text-xs font-medium text-slate-700">
						<span className="text-blue-600">Click to upload</span> or drag and
						drop
					</p>
					<p className="mt-0.5 text-[10px] text-slate-400">
						{helperText ?? "PNG, JPG, or WebP"}
					</p>
				</div>
			)}

			{error && (
				<p role="alert" className="text-xs text-red-600">
					{error}
				</p>
			)}
		</div>
	);
}

export default UploadField;
