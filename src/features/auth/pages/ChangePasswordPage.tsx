import { Button } from "@/components/ui/button";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import { LockKeyhole } from "lucide-react";
import { Controller } from "react-hook-form";
import AuthField from "../components/AuthField";
import AuthMain from "../components/AuthMain";
import useChangePassword from "../hooks/user-change-password";
import { useLocation } from "react-router-dom";
import { Input } from "@/components/ui/input";

function ChangePasswordPage() {
	const { state } = useLocation();
	const {
		handleSubmit,
		control,
		formState: { isSubmitting },
		serverError,
	} = useChangePassword();
	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<AuthMain imagePosition="left">
				<div className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-[#eef1ff] text-[#5570df]">
					<LockKeyhole className="h-7 w-7" aria-hidden="true" />
				</div>
				<h1 className="text-3xl font-bold tracking-tight text-[#151515]">
					Change password
				</h1>
				<p className="mt-2 text-sm leading-6 text-[#7b8491]">
					Choose a new password to keep your account secure.
				</p>

				<form className="mt-7 space-y-5" noValidate onSubmit={handleSubmit}>
					<Controller
						control={control}
						name="changeToken"
						defaultValue={state}
						render={({ field }) => <Input {...field} type="hidden" />}
					/>

					<Controller
						control={control}
						name="password"
						render={({ field, fieldState }) => (
							<AuthField
								id="new-password"
								name={field.name}
								label="Password"
								type="password"
								placeholder="Create a password"
								field={field}
								error={fieldState.error?.message}
							/>
						)}
					/>
					<Controller
						control={control}
						name="confirmPassword"
						render={({ field, fieldState }) => (
							<AuthField
								id="confirm-password"
								name={field.name}
								label="Password"
								type="password"
								placeholder="Create a password"
								field={field}
								error={fieldState.error?.message}
							/>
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
						{isSubmitting ? "Change Password ..." : "Change Password"}
					</Button>
				</form>
			</AuthMain>
			<Footer />
		</div>
	);
}

export default ChangePasswordPage;
