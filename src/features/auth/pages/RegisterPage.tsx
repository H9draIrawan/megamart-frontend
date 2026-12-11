import Paper from "@/assets/images/paper.avif";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import { Link } from "react-router-dom";

function RegisterPage() {
	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<main className="min-h-screen bg-[#f3f5f8] p-4 sm:p-6 lg:grid lg:place-items-center lg:p-8">
				<section className="mx-auto flex min-h-[calc(100vh-32px)] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-[0_16px_50px_rgba(15,23,42,0.1)] sm:min-h-[calc(100vh-48px)] lg:min-h-[min(760px,calc(100vh-64px))] lg:flex-row">
					<div className="relative hidden min-h-140 overflow-hidden lg:block lg:w-[56%] lg:p-3">
						<img
							src={Paper}
							alt=""
							className="h-full w-full rounded-xl object-cover"
						/>
					</div>

					<div className="flex w-full items-center justify-center px-6 py-10 sm:px-12 sm:py-14 lg:w-[44%] lg:px-12">
						<div className="w-full max-w-sm">
							<h1 className="text-3xl font-bold tracking-tight text-[#151515]">
								Create account
							</h1>
							<p className="mt-2 text-sm text-[#7b8491]">
								Sign up to get started with your account.
							</p>

							<form className="mt-7 space-y-5">
								<div className="space-y-2">
									<Label
										htmlFor="register-username"
										className="text-sm text-[#374151]"
									>
										Username
									</Label>
									<Input
										id="register-username"
										name="username"
										autoComplete="username"
										placeholder="Enter your username"
										className="h-11 rounded-lg border-gray-500 px-3 text-sm focus-visible:border-[#5570df] focus-visible:ring-[#5570df]/20"
									/>
								</div>

								<div className="space-y-2">
									<Label
										htmlFor="register-email"
										className="text-sm text-[#374151]"
									>
										Email address
									</Label>
									<Input
										id="register-email"
										name="email"
										type="email"
										autoComplete="email"
										placeholder="johnsmith@gmail.com"
										className="h-11 rounded-lg border-gray-500 px-3 text-sm focus-visible:border-[#5570df] focus-visible:ring-[#5570df]/20"
									/>
								</div>

								<div className="space-y-2">
									<Label
										htmlFor="register-password"
										className="text-sm text-[#374151]"
									>
										Password
									</Label>
									<Input
										id="register-password"
										name="password"
										type="password"
										autoComplete="new-password"
										placeholder="Create a password"
										className="h-11 rounded-lg border-gray-500 px-3 text-sm focus-visible:border-[#5570df] focus-visible:ring-[#5570df]/20"
									/>
								</div>

								<Button
									type="submit"
									className="h-11 w-full rounded-lg text-sm font-semibold text-[#353535] bg-white border-gray-300 hover:border-0 hover:bg-gray-100"
								>
									Sign up
								</Button>
							</form>

							<div className="my-5 flex items-center gap-3 text-lg text-[#9aa1ab]">
								<span className="h-px flex-1 bg-[#eceef1]" />
								or
								<span className="h-px flex-1 bg-[#eceef1]" />
							</div>

							<p className="mt-7 text-center text-sm text-[#7d8289]">
								Already have an account?{" "}
								<Link to={"/auth/login"} className="font-medium text-[#4a67c7]">
									Sign in
								</Link>
							</p>
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
}

export default RegisterPage;
