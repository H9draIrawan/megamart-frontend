import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Trash, Upload, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { env } from "@/config/env";

interface AvatarFieldProps {
	file?: File | string;
	onChange: (file?: File | string) => void;
}

function AvatarField({ file, onChange }: AvatarFieldProps) {
	const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		if (!file) {
			setAvatarUrl(null);
			return;
		}

		if (typeof file === "string") {
			setAvatarUrl(`${env.apiUrl}${file}`);
		} else {
			const url = URL.createObjectURL(file);
			setAvatarUrl(url);
			return () => URL.revokeObjectURL(url);
		}
	}, [file]);

	const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (!file) return;

		onChange(file);
	};

	const handleRemove = () => {
		onChange(undefined);
		if (inputRef.current) inputRef.current.value = "";
	};

	return (
		<div className="flex flex-wrap items-center gap-4 sm:gap-5">
			<div className="relative size-36 shrink-0 rounded-full bg-linear-to-br from-sky-400 via-emerald-400 to-blue-600 p-0.75 shadow-md shadow-slate-200">
				{avatarUrl ? (
					<img
						src={avatarUrl}
						alt="Profile avatar preview"
						className="size-full rounded-full object-cover"
					/>
				) : (
					<div className="flex size-full items-center justify-center rounded-full bg-slate-900 text-4xl font-bold text-white">
						<UserRound className="size-14" role="img" aria-label={"Avatar"} />
					</div>
				)}
			</div>

			<Input
				ref={inputRef}
				type="file"
				accept="image/png,image/jpeg,image/webp"
				className="hidden"
				onChange={handleUpload}
			/>

			<div className="flex flex-col gap-2.5">
				<div>
					<p className="text-sm font-semibold text-slate-800">Profile photo</p>
					<p className="mt-0.5 text-xs text-slate-500">PNG, JPG, or WebP</p>
				</div>
				<div className="flex flex-wrap items-center gap-2">
					<Button
						variant="outline"
						size="sm"
						type="button"
						className="h-8 gap-1.5 rounded-full border-slate-300 bg-white px-4 text-xs font-medium text-slate-800 shadow-sm"
						onClick={() => inputRef.current?.click()}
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
		</div>
	);
}

export default AvatarField;
