import {
	Globe,
	Mail,
	Phone,
	UserRound,
	Map,
	BuildingComplex,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import FormField from "@/features/dashboard/components/FormField";
import ProfileAvatar from "./ProfileAvatar";
import type { User } from "@/types/user";

interface ProfileSettingProps {
	data: User;
}

function ProfileSetting({ data }: ProfileSettingProps) {
	return (
		<section className="w-full px-4 py-4 sm:px-6 md:px-8">
			<div className="mx-auto w-full max-w-4xl border border-slate-100 bg-white p-3 shadow-sm sm:p-4">
				<form
					className="space-y-3"
					onSubmit={(event) => event.preventDefault()}
				>
					<div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(200px,0.8fr)]">
						<div className="space-y-3">
							<FormField
								id="profile-username"
								label="Username"
								icon={UserRound}
							>
								<Input
									id="profile-username"
									name="username"
									autoComplete="username"
									value={data.username}
									placeholder="Enter username"
									className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
								/>
							</FormField>

							<FormField id="profile-email" label="Email" icon={Mail}>
								<Input
									id="profile-email"
									name="email"
									type="email"
									autoComplete="email"
									value={data.email}
									placeholder="Enter email address"
									className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
								/>
							</FormField>
						</div>

						<div className="flex min-h-24 flex-col p-3 sm:min-h-0">
							<div className="flex flex-1 items-center justify-center">
								<ProfileAvatar displayName={data.username!} />
							</div>
						</div>
					</div>

					<FormField id="profile-address" label="Address">
						<Textarea
							id="profile-address"
							name="address"
							autoComplete="address"
							defaultValue={data.address}
							placeholder="Enter address"
							className="min-h-16 resize-y rounded-lg border-slate-200 text-[10px] shadow-none placeholder:text-slate-400"
						/>
					</FormField>

					<div className="grid gap-3 sm:grid-cols-2">
						<FormField id="profile-city" label="City" icon={BuildingComplex}>
							<Input
								id="profile-city"
								name="city"
								autoComplete="city"
								value={data.city}
								placeholder="Enter city"
								className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
							/>
						</FormField>
						<FormField id="profile-postal-code" label="Postal Code" icon={Map}>
							<Input
								id="profile-postal-code"
								name="postalCode"
								autoComplete="postal-code"
								value={data.postal_code}
								placeholder="Enter postal code"
								className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
							/>
						</FormField>
					</div>

					<div className="grid gap-3 sm:grid-cols-2">
						<FormField
							id="profile-country-code"
							label="Country Code"
							icon={Globe}
						>
							<Input
								id="profile-country-code"
								name="countryCode"
								type="tel"
								inputMode="tel"
								value={data.country_code}
								placeholder="Enter country code"
								className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
							/>
						</FormField>
						<FormField id="profile-phone" label="Phone Number" icon={Phone}>
							<Input
								id="profile-phone"
								name="phone"
								type="tel"
								autoComplete="tel-national"
								value={data.phone}
								placeholder="Enter phone number"
								className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
							/>
						</FormField>
					</div>

					<div className="flex justify-end pt-1 sm:justify-start">
						<Button
							type="submit"
							className="h-8 rounded-full bg-blue-600 px-5 text-sm font-medium text-white hover:bg-blue-700"
						>
							Save
						</Button>
					</div>
				</form>
			</div>
		</section>
	);
}

export default ProfileSetting;
