import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Trash, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ProfileAvatarProps {
	displayName: string;
}

function ProfileAvatar({ displayName }: ProfileAvatarProps) {
	const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		return () => {
			if (avatarUrl) URL.revokeObjectURL(avatarUrl);
		};
	}, [avatarUrl]);

	const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (!file) return;

		if (avatarUrl) URL.revokeObjectURL(avatarUrl);
		setAvatarUrl(URL.createObjectURL(file));
	};

	const handleRemove = () => {
		if (avatarUrl) URL.revokeObjectURL(avatarUrl);
		setAvatarUrl(null);
		if (inputRef.current) inputRef.current.value = "";
	};

	return (
		<div className="mb-5 flex items-center gap-5">
			<div className="relative size-24 rounded-full bg-linear-to-r from-red-500 via-green-500 to-blue-500 p-2">
				{avatarUrl ? (
					<img
						src={avatarUrl}
						alt="Profile avatar preview"
						className="size-full rounded-full object-cover"
					/>
				) : (
					<div className="flex size-full items-center justify-center rounded-full bg-slate-900 text-xl font-bold text-white">
						{displayName.charAt(0).toUpperCase()}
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

			<div className="flex items-center gap-2">
				<Button
					variant="outline"
					size="sm"
					type="button"
					className="h-8 gap-1.5 rounded-full border-slate-900 px-4 text-xs font-medium text-slate-800"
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
	);
}

export default ProfileAvatar;
