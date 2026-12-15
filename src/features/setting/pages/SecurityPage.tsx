import { useState, type FormEvent } from "react";
import { KeyRound, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import PasswordUpdateForm from "../components/PasswordUpdateForm";
import ProfileField from "../components/ProfileField";
import ProfileSidebar from "../components/ProfileSidebar";
import SecurityAction from "../components/SecurityAction";

function SecurityPage() {
	const [deleteNotice, setDeleteNotice] = useState("");
	const [passwordNotice, setPasswordNotice] = useState("");

	function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setPasswordNotice("Password updates are not connected yet.");
	}

	function handleDeleteConfirm() {
		setDeleteNotice("Account deletion is not connected yet.");
	}

	return (
		<div className="min-h-screen bg-white text-slate-950">
			<Header />
			<main className="mx-auto min-h-170 max-w-7xl">
				<h1 className="border-b border-slate-200 px-4 py-3 text-[17px] font-medium sm:px-6">
					Account
				</h1>

				<div className="grid md:grid-cols-[170px_minmax(0,auto)]">
					<ProfileSidebar />
					<section className="w-full px-4 py-5 sm:px-6 md:px-8">
						<div className="mx-auto w-full max-w-4xl space-y-5">
							<PasswordUpdateForm
								onSubmit={handlePasswordSubmit}
								notice={passwordNotice}
							>
								<div className="space-y-4">
									<ProfileField id="current-password" label="Current password">
										<Input
											id="current-password"
											name="currentPassword"
											type="password"
											autoComplete="current-password"
											placeholder="Enter current password"
											className="h-10 border-slate-200 text-sm shadow-none placeholder:text-slate-400"
											minLength={8}
											required
										/>
									</ProfileField>
									<div className="grid gap-4 sm:grid-cols-2">
										<ProfileField id="new-password" label="New password">
											<Input
												id="new-password"
												name="newPassword"
												type="password"
												autoComplete="new-password"
												placeholder="Enter new password"
												className="h-10 border-slate-200 text-sm shadow-none placeholder:text-slate-400"
												minLength={8}
												required
											/>
											<p className="text-[11px] leading-5 text-slate-400">
												Use at least 8 characters with a mix of letters and
												numbers.
											</p>
										</ProfileField>
										<ProfileField
											id="confirm-password"
											label="Confirm new password"
										>
											<Input
												id="confirm-password"
												name="confirmPassword"
												type="password"
												autoComplete="new-password"
												placeholder="Re-enter new password"
												className="h-10 border-slate-200 text-sm shadow-none placeholder:text-slate-400"
												minLength={8}
												required
											/>
										</ProfileField>
									</div>
								</div>
								<div className="flex items-center gap-2 pt-1">
									<Button
										type="submit"
										className="h-9 rounded-md bg-sky-700 px-4 text-xs text-white hover:bg-sky-800"
									>
										<KeyRound aria-hidden="true" />
										Update password
									</Button>
								</div>
							</PasswordUpdateForm>

							<SecurityAction
								title="Delete account"
								description="Permanently remove your account and personal data. This action cannot be undone."
								actionLabel="Delete account"
								confirmTitle="Delete your account?"
								confirmDescription={
									<p>
										This permanently removes your account and its data. You
										won't be able to undo this action.
									</p>
								}
								confirmLabel="Confirm deletion"
								icon={Trash2}
								notice={deleteNotice}
								onOpen={() => setDeleteNotice("")}
								onConfirm={handleDeleteConfirm}
							/>
						</div>
					</section>
				</div>
			</main>
			<Footer />
		</div>
	);
}

export default SecurityPage;
