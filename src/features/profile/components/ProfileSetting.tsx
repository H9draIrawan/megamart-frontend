import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ProfileAvatar from "./ProfileAvatar";
import ProfileField from "./ProfileField";
import type { User } from "@/types/user";

interface ProfileSettingProps {
	data: User;
}

function ProfileSetting({ data }: ProfileSettingProps) {
	return (
		<section className="px-4 py-5 sm:px-6 md:px-8">
			<ProfileAvatar displayName={data.username!} />

			<form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
				<ProfileField label="Username">
					<Input
						value={data.username}
						className="h-10 rounded-md border-slate-300 bg-white px-3 text-sm focus-visible:border-sky-500 focus-visible:ring-sky-100"
					/>
				</ProfileField>
				<ProfileField label="Email">
					<Input
						value={data.email}
						className="h-10 rounded-md border-slate-300 bg-white px-3 text-sm focus-visible:border-sky-500 focus-visible:ring-sky-100"
					/>
				</ProfileField>

				<ProfileField label="Phone">
					<Input
						value={data.phone || ""}
						className="h-10 rounded-md border-slate-300 bg-white px-3 text-sm focus-visible:border-sky-500 focus-visible:ring-sky-100"
					/>
				</ProfileField>
				<div className="grid gap-5 sm:grid-cols-2"></div>

				<div className="flex flex-wrap items-center justify-between gap-3 pt-1">
					<div className="flex gap-2">
						<Button
							className="h-9 rounded-full bg-sky-600 px-5 text-xs font-medium text-white hover:bg-sky-700"
							type="submit"
						>
							Save Changes
						</Button>
						<Button
							variant="outline"
							className="h-9 rounded-full border-slate-900 px-5 text-xs font-medium text-slate-800"
							type="button"
						>
							Cancel
						</Button>
					</div>
					<Button
						variant="destructive"
						className="h-9 rounded-md bg-red-700 px-5 text-xs font-medium text-white hover:bg-red-800"
						type="button"
					>
						Delete Account
					</Button>
				</div>
			</form>
		</section>
	);
}

export default ProfileSetting;
