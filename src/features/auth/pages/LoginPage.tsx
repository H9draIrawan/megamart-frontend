import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "react-router-dom";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import AuthDivider from "../components/AuthDivider";
import AuthField from "../components/AuthField";
import AuthMain from "../components/AuthMain";
import AuthSwitchLink from "../components/AuthSwitchLink";

function LoginPage() {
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

				<form className="mt-7 space-y-5">
					<AuthField
						id="login-email"
						name="email"
						label="Email address"
						type="email"
						autoComplete="email"
						placeholder="johnsmith@gmail.com"
					/>
					<AuthField
						id="login-password"
						name="password"
						label="Password"
						type="password"
						autoComplete="current-password"
						placeholder="Enter your password"
					/>
					<div className="flex justify-between gap-4 text-sm font-medium">
						<Link
							to="/auth/activate"
							className="text-[#4a67c7] hover:underline"
						>
							Forgot password
						</Link>
					</div>
					<label className="flex items-center gap-2 text-sm text-[#4b5563]">
						<Checkbox
							aria-label="Remember me"
							className="border-[#cbd2df] data-checked:border-[#5570df] data-checked:bg-[#5570df]"
						/>
						Remember me
					</label>
					<Button
						type="submit"
						className="h-11 w-full rounded-lg border-gray-300 bg-white text-sm font-semibold text-[#353535] hover:border-0 hover:bg-gray-100"
					>
						Sign in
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
