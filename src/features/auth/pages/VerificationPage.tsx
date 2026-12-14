import { Controller } from "react-hook-form";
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
import AuthMain from "../components/AuthMain";
import useVerifyOtp from "../hooks/user-verify-otp";

function VerificationPage() {
	const {
		handleSubmit,
		control,
		formState: { isSubmitting },
		serverError,
	} = useVerifyOtp();

	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<AuthMain imagePosition="right">
				<div className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-[#eef1ff] text-[#5570df]">
					<Mail className="h-7 w-7" aria-hidden="true" />
				</div>
				<h1 className="text-3xl font-bold tracking-tight text-[#151515]">
					Verification your account
				</h1>
				<p className="mt-2 text-sm leading-6 text-[#7b8491]">
					Enter the activation code sent to your email address to verify your
					account.
				</p>

				<form className="mt-7 space-y-5" noValidate onSubmit={handleSubmit}>
					<Controller
						control={control}
						name="otp"
						render={({ field, fieldState }) => (
							<div className="space-y-4">
								<Label
									htmlFor="activation-code"
									className="text-sm text-[#374151]"
								>
									Activation code
								</Label>
								<InputOTP
									id="activation-code"
									name={field.name}
									inputMode="numeric"
									autoComplete="one-time-code"
									maxLength={6}
									pattern="[0-9]*"
									required
									value={field.value}
									onChange={field.onChange}
									onBlur={field.onBlur}
									ref={field.ref}
									containerClassName="w-full justify-start"
									className="w-full"
									aria-invalid={Boolean(fieldState.error)}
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
								{fieldState.error?.message && (
									<p role="alert" className="mt-2 text-sm text-red-600">
										{fieldState.error.message}
									</p>
								)}
							</div>
						)}
					/>

					{serverError && (
						<p role="alert" className="text-sm text-red-600">
							{serverError}
						</p>
					)}
					<Button
						type="submit"
						disabled={isSubmitting}
						className="h-11 w-full rounded-lg border-gray-300 bg-white text-sm font-semibold text-[#353535] hover:border-0 hover:bg-gray-100"
					>
						{isSubmitting ? "Submitting ..." : "Submit"}
					</Button>
				</form>
			</AuthMain>
			<Footer />
		</div>
	);
}

export default VerificationPage;
