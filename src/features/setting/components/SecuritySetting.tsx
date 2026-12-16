import { KeyRound, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SettingField from "./SettingField";

function SecuritySetting() {
	return (
		<section className="border border-slate-100 bg-white p-3 shadow-sm sm:p-4">
			<div className="flex items-start gap-3 border-b border-slate-100 pb-3">
				<div className="grid size-9 shrink-0 place-items-center rounded-lg bg-sky-50 text-sky-700">
					<ShieldCheck aria-hidden="true" className="size-5" />
				</div>
				<div>
					<h3 className="text-sm font-semibold text-slate-900">
						Update password
					</h3>
					<p className="mt-1 text-xs leading-5 text-slate-500">
						Choose a strong password you don't use elsewhere.
					</p>
				</div>
			</div>

			<form className="mt-3 space-y-3">
				<div className="space-y-3">
					<SettingField id="current-password" label="Current password">
						<Input
							id="current-password"
							name="currentPassword"
							type="password"
							autoComplete="current-password"
							placeholder="Enter current password"
							className="h-9 border-slate-200 text-xs shadow-none placeholder:text-slate-400"
							minLength={8}
							required
						/>
					</SettingField>

					<div className="grid gap-3 sm:grid-cols-2">
						<SettingField id="new-password" label="New password">
							<Input
								id="new-password"
								name="newPassword"
								type="password"
								autoComplete="new-password"
								placeholder="Enter new password"
								className="h-9 border-slate-200 text-xs shadow-none placeholder:text-slate-400"
								minLength={8}
								required
							/>
							<p className="text-[11px] leading-5 text-slate-400">
								Use at least 8 characters with a mix of letters and numbers.
							</p>
						</SettingField>

						<SettingField id="confirm-password" label="Confirm new password">
							<Input
								id="confirm-password"
								name="confirmPassword"
								type="password"
								autoComplete="new-password"
								placeholder="Re-enter new password"
								className="h-9 border-slate-200 text-xs shadow-none placeholder:text-slate-400"
								minLength={8}
								required
							/>
						</SettingField>
					</div>
				</div>

				<div className="flex justify-end pt-1 sm:justify-start">
					<Button
						type="submit"
						className="h-8 rounded-full bg-sky-600 px-5 text-sm font-medium text-white hover:bg-sky-700"
					>
						<KeyRound aria-hidden="true" />
						Update password
					</Button>
				</div>
			</form>
		</section>
	);
}

export default SecuritySetting;
