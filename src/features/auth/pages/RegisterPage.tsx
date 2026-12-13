import { Button } from "@/components/ui/button";
import { Controller } from "react-hook-form";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import AuthDivider from "../components/AuthDivider";
import AuthField from "../components/AuthField";
import AuthMain from "../components/AuthMain";
import AuthSwitchLink from "../components/AuthSwitchLink";
import useRegister from "../hooks/use-register";

function RegisterPage() {
	const {
		handleSubmit,
		control,
		formState: { isSubmitting },
		serverError,
	} = useRegister();

	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<AuthMain imagePosition="left">
				<h1 className="text-3xl font-bold tracking-tight text-[#151515]">
					Create account
				</h1>
				<p className="mt-2 text-sm text-[#7b8491]">
					Sign up to get started with your account.
				</p>

				<form className="mt-7 space-y-5" noValidate onSubmit={handleSubmit}>
					<Controller
						control={control}
						name="username"
						render={({ field, fieldState }) => (
							<AuthField
								id="register-username"
								name={field.name}
								label="Username"
								placeholder="Enter your username"
								field={field}
								error={fieldState.error?.message}
							/>
						)}
					/>
					<Controller
						control={control}
						name="email"
						render={({ field, fieldState }) => (
							<AuthField
								id="register-email"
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
								id="register-password"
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
						{isSubmitting ? "Signing up..." : "Sign up"}
					</Button>
				</form>

				<AuthDivider />
				<AuthSwitchLink
					prompt="Already have an account?"
					to="/auth/login"
					linkText="Sign in"
				/>
			</AuthMain>
			<Footer />
		</div>
	);
}

export default RegisterPage;
