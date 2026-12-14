import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import AuthField from "../components/AuthField";
import AuthMain from "../components/AuthMain";
import useResendOtp from "../hooks/user-resend-otp";
import { Controller } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { Input } from "@/components/ui/input";

function ChooseUserPage() {
	const { state } = useLocation();
	const {
		handleSubmit,
		control,
		formState: { isSubmitting },
		serverError,
	} = useResendOtp();

	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<AuthMain imagePosition="left">
				<div className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-[#eef1ff] text-[#5570df]">
					<Mail className="h-7 w-7" aria-hidden="true" />
				</div>
				<h1 className="text-3xl font-bold tracking-tight text-[#151515]">
					Choose your account
				</h1>
				<p className="mt-2 text-sm leading-6 text-[#7b8491]">
					Enter the activation code sent to your email address to verify your
					account.
				</p>

				<form className="mt-7 space-y-5" noValidate onSubmit={handleSubmit}>
					<Controller
						control={control}
						name="purpose"
						defaultValue={state}
						render={({ field }) => <Input {...field} type="hidden" />}
					/>

					<Controller
						control={control}
						name="email"
						render={({ field, fieldState }) => (
							<AuthField
								id="choose-email"
								name={field.name}
								label="Email address"
								type="email"
								placeholder="Enter your email"
								field={field}
								error={fieldState.error?.message}
							/>
						)}
					/>

					<Button
						type="submit"
						disabled={isSubmitting}
						className="h-11 w-full rounded-lg border-gray-300 bg-white text-sm font-semibold text-[#353535] hover:border-0 hover:bg-gray-100"
					>
						{isSubmitting ? "Submitting ..." : "Submit"}
					</Button>
					{serverError && (
						<p role="alert" className="text-sm text-red-600">
							{serverError}
						</p>
					)}
				</form>
			</AuthMain>
			<Footer />
		</div>
	);
}

export default ChooseUserPage;
