import type { ReactNode } from "react";
import Paper from "@/assets/images/paper.avif";

interface AuthMainProps {
	children: ReactNode;
	imagePosition?: "left" | "right";
}

function AuthMain({ children, imagePosition = "right" }: AuthMainProps) {
	return (
		<main className="min-h-screen bg-[#f3f5f8] p-4 sm:p-6 lg:grid lg:place-items-center lg:p-8">
			<section
				className={`mx-auto flex min-h-[calc(100vh-32px)] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-[0_16px_50px_rgba(15,23,42,0.1)] sm:min-h-[calc(100vh-48px)] lg:min-h-[min(760px,calc(100vh-64px))] lg:flex-row ${
					imagePosition === "left" ? "lg:flex-row-reverse" : ""
				}`}
			>
				<div className="flex w-full items-center justify-center px-6 py-10 sm:px-12 sm:py-14 lg:w-[44%] lg:px-12">
					<div className="w-full max-w-sm">{children}</div>
				</div>
				<div className="relative hidden min-h-140 overflow-hidden lg:block lg:w-[56%] lg:p-3">
					<img
						src={Paper}
						alt=""
						className="h-full w-full rounded-xl object-cover"
					/>
				</div>
			</section>
		</main>
	);
}

export default AuthMain;
