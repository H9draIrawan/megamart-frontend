import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { env } from "@/config/env";
import { ImagePlus, Trash, Upload, UserRound, X } from "lucide-react";
import {
	useEffect,
	useRef,
	useState,
	type ChangeEvent,
	type DragEvent,
	type KeyboardEvent,
} from "react";

interface UploadFieldProps {
	id: string;
	name: string;
	label: string;
	variant?: "image" | "avatar";
	accept?: string;
	file?: File | string;
	onChange?: (file?: File | string) => void;
}

const DEFAULT_ACCEPT = "image/png,image/jpeg,image/webp";
const MAX_FILE_SIZE = 10 * 1024 * 1024;

function getPreviewUrl(file: File | string) {
	return typeof file === "string"
		? `${env.apiUrl}${file}`
		: URL.createObjectURL(file);
}

function getFileName(file: File | string) {
	return typeof file === "string" ? file.split("/").pop() : file.name;
}

function normalizeFile(file?: File | string) {
	if (typeof file !== "string") return file;
	const normalizedFile = file.trim();
	const fileName = normalizedFile.split(/[/?#]/).filter(Boolean).pop();
	return fileName && fileName !== "undefined" ? file : undefined;
}

function UploadField({
	id,
	name,
	label,
	variant = "image",
	accept = DEFAULT_ACCEPT,
	file,
	onChange,
}: UploadFieldProps) {
	const inputRef = useRef<HTMLInputElement>(null);
	const [selectedFile, setSelectedFile] = useState<File>();
	const [previewUrl, setPreviewUrl] = useState("");
	const [isDragging, setIsDragging] = useState(false);
	const [error, setError] = useState("");

	const isControlled = onChange !== undefined;
	const activeFile = normalizeFile(isControlled ? file : selectedFile);
	const isAvatar = variant === "avatar";

	useEffect(() => {
		if (!activeFile) {
			setPreviewUrl("");
			return;
		}

		if (typeof activeFile === "string") {
			setPreviewUrl(getPreviewUrl(activeFile));
			return;
		}

		const objectUrl = getPreviewUrl(activeFile);
		setPreviewUrl(objectUrl);
		return () => URL.revokeObjectURL(objectUrl);
	}, [activeFile]);

	const resetInput = () => {
		if (inputRef.current) inputRef.current.value = "";
	};

	const setFile = (nextFile?: File) => {
		if (!nextFile) return;

		const validationError = !nextFile.type.startsWith("image/")
			? "Please choose an image file."
			: nextFile.size > MAX_FILE_SIZE
				? "The image must be smaller than 10 MB."
				: "";
		if (validationError) {
			setError(validationError);
			resetInput();
			return;
		}

		setError("");
		if (isControlled) {
			onChange(nextFile);
		} else {
			setSelectedFile(nextFile);
		}
	};

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setFile(event.currentTarget.files?.[0]);
	};

	const handleDrop = (event: DragEvent<HTMLDivElement>) => {
		event.preventDefault();
		setIsDragging(false);

		const droppedFile = event.dataTransfer.files?.[0];
		if (droppedFile && inputRef.current) {
			const transfer = new DataTransfer();
			transfer.items.add(droppedFile);
			inputRef.current.files = transfer.files;
		}
		setFile(droppedFile);
	};

	const handleRemove = () => {
		if (isControlled) {
			onChange(undefined);
		} else {
			setSelectedFile(undefined);
		}
		setError("");
		resetInput();
	};

	const openFilePicker = () => {
		if (isAvatar && inputRef.current) inputRef.current.value = "";
		inputRef.current?.click();
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			openFilePicker();
		}
	};

	const errorMessage = error ? (
		<p role="alert" className="text-xs text-red-600">
			{error}
		</p>
	) : null;

	if (isAvatar) {
		return (
			<div className="flex flex-wrap items-center gap-4 sm:gap-5">
				<div className="relative size-36 shrink-0 rounded-full bg-linear-to-br from-sky-400 via-emerald-400 to-blue-600 p-0.75 shadow-md shadow-slate-200">
					{activeFile && previewUrl ? (
						<img
							alt={label}
							src={previewUrl}
							className="size-full rounded-full object-cover"
						/>
					) : (
						<div className="flex size-full items-center justify-center rounded-full bg-slate-900 text-4xl font-bold text-white">
							<UserRound className="size-14" role="img" aria-label="Avatar" />
						</div>
					)}
				</div>

				<Input
					ref={inputRef}
					id={id}
					name={name}
					type="file"
					accept={accept}
					className="hidden"
					onChange={handleChange}
				/>

				<div className="flex flex-col gap-2.5">
					<div>
						<p className="text-sm font-semibold text-slate-800">{label}</p>
						<p className="mt-0.5 text-xs text-slate-500">PNG, JPG, or WebP</p>
					</div>
					<div className="flex flex-wrap items-center gap-2">
						<Button
							variant="outline"
							size="sm"
							type="button"
							className="h-8 gap-1.5 rounded-full border-slate-300 bg-white px-4 text-xs font-medium text-slate-800 shadow-sm"
							onClick={openFilePicker}
						>
							<Upload className="size-3" />
							Upload
						</Button>
						<Button
							variant="secondary"
							size="sm"
							type="button"
							className="h-8 gap-1.5 rounded-full px-3 text-xs text-slate-700"
							onClick={handleRemove}
						>
							<Trash className="size-3" />
							Remove
						</Button>
					</div>
				</div>
				{errorMessage && <div className="w-full">{errorMessage}</div>}
			</div>
		);
	}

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

			{previewUrl && activeFile ? (
				<div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50/60 p-2.5">
					<img
						src={previewUrl}
						alt="Product image preview"
						className="size-16 shrink-0 rounded-md border border-slate-100 bg-white object-cover"
					/>
					<div className="min-w-0 flex-1">
						<p className="truncate text-xs font-medium text-slate-700">
							{getFileName(activeFile)}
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
						PNG, JPG, or WebP. Maximum 10 MB.
					</p>
				</div>
			)}

			{errorMessage}
		</div>
	);
}

export default UploadField;
