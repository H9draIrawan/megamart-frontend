import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import AuthMain from "../components/AuthMain";
import AuthSwitchLink from "../components/AuthSwitchLink";

function PasswordPage() {
	const [message, setMessage] = useState("");

	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<AuthMain imagePosition="left">
				<div className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-[#eef1ff] text-[#5570df]">
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.7"
						className="h-7 w-7"
						aria-hidden="true"
					>
						<rect x="4" y="10" width="16" height="11" rx="2" />
						<path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" />
					</svg>
				</div>
				<h1 className="text-3xl font-bold tracking-tight text-[#151515]">
					Change password
				</h1>
				<p className="mt-2 text-sm leading-6 text-[#7b8491]">
					Choose a new password to keep your account secure.
				</p>

				<form
					className="mt-7 space-y-5"
					onSubmit={(event) => {
						event.preventDefault();
						const formData = new FormData(event.currentTarget);
						const newPassword = formData.get("newPassword");
						const confirmPassword = formData.get("confirmPassword");

						if (newPassword !== confirmPassword) {
							setMessage("New password and confirmation do not match.");
							return;
						}

						setMessage(
							"Password changes are not connected to a service yet. Please try again later.",
						);
					}}
				>
					<div className="space-y-2">
						<Label htmlFor="new-password" className="text-sm text-[#374151]">
							New password
						</Label>
						<Input
							id="new-password"
							name="newPassword"
							type="password"
							autoComplete="new-password"
							placeholder="Create a new password"
							minLength={8}
							required
							className="h-11 rounded-lg border-gray-500 px-3 text-sm focus-visible:border-[#5570df] focus-visible:ring-[#5570df]/20"
						/>
					</div>
					<div className="space-y-2">
						<Label
							htmlFor="confirm-password"
							className="text-sm text-[#374151]"
						>
							Confirm new password
						</Label>
						<Input
							id="confirm-password"
							name="confirmPassword"
							type="password"
							autoComplete="new-password"
							placeholder="Re-enter your new password"
							minLength={8}
							required
							className="h-11 rounded-lg border-gray-500 px-3 text-sm focus-visible:border-[#5570df] focus-visible:ring-[#5570df]/20"
						/>
					</div>
					{message && (
						<p role="alert" className="text-sm text-red-600">
							{message}
						</p>
					)}
					<Button
						type="submit"
						className="h-11 w-full rounded-lg border-gray-300 bg-white text-sm font-semibold text-[#353535] hover:border-0 hover:bg-gray-100"
					>
						Update password
					</Button>
				</form>

				<AuthSwitchLink prompt="Back to" to="/auth/login" linkText="Sign in" />
			</AuthMain>
			<Footer />
		</div>
	);
}

export default PasswordPage;
