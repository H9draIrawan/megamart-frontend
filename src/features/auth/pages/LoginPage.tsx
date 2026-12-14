import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Controller } from "react-hook-form";
import { Link } from "react-router-dom";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import AuthDivider from "../components/AuthDivider";
import AuthField from "../components/AuthField";
import AuthMain from "../components/AuthMain";
import AuthSwitchLink from "../components/AuthSwitchLink";
import useLogin from "../hooks/use-login";

function LoginPage() {
	const {
		handleSubmit,
		control,
		formState: { isSubmitting },
		serverError,
	} = useLogin();

	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<AuthMain>
				<h1 className="text-3xl font-bold tracking-tight text-[#151515]">
					Sign in
				</h1>
				<p className="mt-2 text-sm text-[#7b8491]">
					Please login to continue to your account.
				</p>

				<form className="mt-7 space-y-5" noValidate onSubmit={handleSubmit}>
					<Controller
						control={control}
						name="email"
						render={({ field, fieldState }) => (
							<AuthField
								id="login-email"
								name={field.name}
								label="Email address"
								type="email"
								placeholder="Enter your email"
								field={field}
								error={fieldState.error?.message}
							/>
						)}
					/>

					<Controller
						control={control}
						name="password"
						render={({ field, fieldState }) => (
							<AuthField
								id="login-password"
								name={field.name}
								label="Password"
								type="password"
								placeholder="Enter your password"
								field={field}
								error={fieldState.error?.message}
							/>
						)}
					/>
					<div className="flex justify-between gap-4 text-sm font-medium">
						<Link
							to="/auth/choose-user"
							state={"change-password"}
							className="text-[#4a67c7] hover:underline"
						>
							Forgot password
						</Link>
					</div>
					<Controller
						control={control}
						name="rememberMe"
						render={({ field, fieldState }) => (
							<div>
								<label className="flex items-center gap-2 text-sm text-[#4b5563]">
									<Checkbox
										aria-label="Remember me"
										name={field.name}
										checked={field.value}
										onCheckedChange={field.onChange}
										onBlur={field.onBlur}
										ref={field.ref}
										className="border-[#cbd2df] data-checked:border-[#5570df] data-checked:bg-[#5570df]"
									/>
									Remember me
								</label>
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
						{isSubmitting ? "Signing in..." : "Sign in"}
					</Button>
				</form>

				<AuthDivider />
				<AuthSwitchLink
					prompt="Need an account?"
					to="/auth/register"
					linkText="Create one"
				/>
			</AuthMain>
			<Footer />
		</div>
	);
}

export default LoginPage;
