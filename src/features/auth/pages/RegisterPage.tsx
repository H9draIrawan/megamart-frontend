import { Button } from "@/components/ui/button";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import AuthDivider from "../components/AuthDivider";
import AuthField from "../components/AuthField";
import AuthMain from "../components/AuthMain";
import AuthSwitchLink from "../components/AuthSwitchLink";

function RegisterPage() {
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

				<form className="mt-7 space-y-5">
					<AuthField
						id="register-username"
						name="username"
						label="Username"
						autoComplete="username"
						placeholder="Enter your username"
					/>
					<AuthField
						id="register-email"
						name="email"
						label="Email address"
						type="email"
						autoComplete="email"
						placeholder="johnsmith@gmail.com"
					/>
					<AuthField
						id="register-password"
						name="password"
						label="Password"
						type="password"
						autoComplete="new-password"
						placeholder="Create a password"
					/>
					<Button
						type="submit"
						className="h-11 w-full rounded-lg border-gray-300 bg-white text-sm font-semibold text-[#353535] hover:border-0 hover:bg-gray-100"
					>
						Sign up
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
