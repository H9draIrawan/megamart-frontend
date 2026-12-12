import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import {
	InputOTP,
	InputOTPGroup,
	InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import AuthField from "../components/AuthField";
import AuthMain from "../components/AuthMain";
import AuthSwitchLink from "../components/AuthSwitchLink";

function ActivationPage() {
	const [message, setMessage] = useState("");
	const [activationCode, setActivationCode] = useState("");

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
						<rect x="3" y="5" width="18" height="14" rx="2" />
						<path d="m4 7 8 6 8-6" />
					</svg>
				</div>
				<h1 className="text-3xl font-bold tracking-tight text-[#151515]">
					Activate your account
				</h1>
				<p className="mt-2 text-sm leading-6 text-[#7b8491]">
					Enter the activation code sent to your email address to verify your
					account.
				</p>

				<form
					className="mt-7 space-y-5"
					onSubmit={(event) => {
						event.preventDefault();
						setMessage(
							"Account activation is not connected to a service yet. Please try again later.",
						);
					}}
				>
					<AuthField
						id="activation-email"
						name="email"
						label="Email address"
						type="email"
						autoComplete="email"
						placeholder="johnsmith@gmail.com"
					/>
					<Button
						type="button"
						variant="outline"
						className="h-11 w-full border-gray-300 bg-white text-sm font-semibold text-[#353535] hover:bg-gray-100"
						onClick={() =>
							setMessage(
								"OTP requests are not connected to a service yet. Please try again later.",
							)
						}
					>
						<Mail />
						Request OTP code
					</Button>
					<div className="space-y-2">
						<Label htmlFor="activation-code" className="text-sm text-[#374151]">
							Activation code
						</Label>
						<InputOTP
							id="activation-code"
							name="activationCode"
							inputMode="numeric"
							autoComplete="one-time-code"
							maxLength={6}
							pattern="[0-9]*"
							required
							value={activationCode}
							onChange={(value) => {
								setActivationCode(value);
								setMessage("");
							}}
							containerClassName="w-full justify-start"
							className="w-full"
						>
							<InputOTPGroup className="gap-2 rounded-none">
								{Array.from({ length: 6 }, (_, index) => (
									<InputOTPSlot
										key={index}
										index={index}
										className="size-11 rounded-lg border border-gray-300 text-base focus-visible:border-[#5570df] data-[active=true]:border-[#5570df] data-[active=true]:ring-[#5570df]/20"
									/>
								))}
							</InputOTPGroup>
						</InputOTP>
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
						Submit
					</Button>
				</form>

				<AuthSwitchLink
					prompt="Already activated?"
					to="/auth/login"
					linkText="Sign in"
				/>
			</AuthMain>
			<Footer />
		</div>
	);
}

export default ActivationPage;
