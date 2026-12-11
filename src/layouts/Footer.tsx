function Footer() {
	return (
		<footer className="mt-10 bg-sky-600 text-white">
			<div className="mx-auto max-w-7xl px-8 pb-8 pt-10">
				<div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
					<div>
						<a href="#" className="text-2xl font-bold tracking-tight">
							MegaMart
						</a>

						<h3 className="mt-6 border-b border-sky-400/60 pb-2 text-xs font-semibold">
							Contact Us
						</h3>
						<div className="mt-4 space-y-4 text-[10px] text-sky-50">
							<div className="flex items-start gap-3">
								<svg
									className="mt-0.5 h-4 w-4 shrink-0"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.8"
								>
									<circle cx="12" cy="12" r="9" />
									<path d="M12 7v5l3 2" />
								</svg>
								<div>
									<p className="font-semibold">WhatsApp</p>
									<p>+1 202-918-2132</p>
								</div>
							</div>
							<div className="flex items-start gap-3">
								<svg
									className="mt-0.5 h-4 w-4 shrink-0"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.8"
								>
									<rect x="3" y="5" width="18" height="14" rx="2" />
									<path d="m4 7 8 6 8-6" />
								</svg>
								<div>
									<p className="font-semibold">Call Us</p>
									<p>+1 202-918-2132</p>
								</div>
							</div>
						</div>

						<h3 className="mt-6 text-xs font-semibold">Download App</h3>
						<div className="mt-3 flex gap-2">
							<a
								href="#app-store"
								className="flex h-9 items-center gap-2 rounded-md bg-sky-950 px-2.5"
							>
								<svg
									className="h-5 w-5"
									viewBox="0 0 24 24"
									fill="currentColor"
								>
									<path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.21 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.05.06 1.79.56 2.41.61.94-.2 1.85-.63 2.87-.57 1.23.1 2.15.58 2.77 1.47-2.56 1.53-1.95 4.91.56 5.87-.59 1.54-1.35 3.07-2.61 4.59l2 .0ZM12.03 7.25C11.88 5.02 13.69 3.18 15.77 3c.29 2.58-2.34 4.5-3.74 4.25Z" />
								</svg>
								<div className="leading-none">
									<p className="text-[6px]">Download on the</p>
									<p className="mt-1 text-[10px] font-semibold">App Store</p>
								</div>
							</a>
							<a
								href="#google-play"
								className="flex h-9 items-center gap-2 rounded-md bg-sky-950 px-2.5"
							>
								<svg className="h-5 w-5" viewBox="0 0 24 24">
									<path
										fill="#34A853"
										d="M3.2 2.7 12.7 12l-9.5 9.3a3 3 0 0 1-.7-1.9V4.6c0-.7.3-1.4.7-1.9Z"
									/>
									<path
										fill="#FBBC04"
										d="m12.7 12 3.2-3.2 4 2.2c.9.5.9 1.5 0 2l-4 2.3-3.2-3.3Z"
									/>
									<path fill="#4285F4" d="m3.2 2.7 12.7 6.1-3.2 3.2L3.2 2.7Z" />
									<path
										fill="#EA4335"
										d="m3.2 21.3 12.7-6.2-3.2-3.1-9.5 9.3Z"
									/>
								</svg>
								<div className="leading-none">
									<p className="text-[6px]">GET IT ON</p>
									<p className="mt-1 text-[10px] font-semibold">Google Play</p>
								</div>
							</a>
						</div>
					</div>

					<div>
						<h3 className="border-b border-sky-400/60 pb-2 text-xs font-semibold">
							Most Popular Categories
						</h3>
						<ul className="mt-4 space-y-2.5 text-[10px] text-sky-50">
							{[
								"Staples",
								"Beverages",
								"Personal Care",
								"Home Care",
								"Baby Care",
								"Vegetables & Fruits",
								"Snacks & Foods",
								"Dairy & Bakery",
							].map((item) => (
								<li key={item}>
									<a href={`#${item}`} className="flex items-center gap-2">
										<span className="text-[7px]">●</span>
										{item}
									</a>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h3 className="border-b border-sky-400/60 pb-2 text-xs font-semibold">
							Customer Services
						</h3>
						<ul className="mt-4 space-y-2.5 text-[10px] text-sky-50">
							{[
								"About Us",
								"Terms & Conditions",
								"FAQ",
								"Privacy Policy",
								"E-waste Policy",
								"Cancellation & Return Policy",
							].map((item) => (
								<li key={item}>
									<a href={`#${item}`} className="flex items-center gap-2">
										<span className="text-[7px]">●</span>
										{item}
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>

				<div className="mt-8 border-t border-sky-400/60 pt-5 text-center text-[9px] text-sky-100">
					© 2022 All rights reserved. Reliance Retail Ltd.
				</div>
			</div>
		</footer>
	);
}

export default Footer;
