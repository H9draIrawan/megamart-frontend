import {
	ChevronRight,
	MessageCircle,
	Phone,
	Play,
	Smartphone,
} from "lucide-react";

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
								<MessageCircle className="mt-0.5 size-4 shrink-0" />
								<div>
									<p className="font-semibold">WhatsApp</p>
									<p>+1 202-918-2132</p>
								</div>
							</div>
							<div className="flex items-start gap-3">
								<Phone className="mt-0.5 size-4 shrink-0" />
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
								<Smartphone className="size-5" />
								<div className="leading-none">
									<p className="text-[6px]">Download on the</p>
									<p className="mt-1 text-[10px] font-semibold">App Store</p>
								</div>
							</a>
							<a
								href="#google-play"
								className="flex h-9 items-center gap-2 rounded-md bg-sky-950 px-2.5"
							>
								<Play className="size-5 fill-white" />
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
										<ChevronRight className="size-3 shrink-0" />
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
										<ChevronRight className="size-3 shrink-0" />
										{item}
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>

				<div className="mt-8 border-t border-sky-400/60 pt-5 text-center text-[9px] text-sky-100">
					© 2026 All rights reserved. Reliance Retail Ltd.
				</div>
			</div>
		</footer>
	);
}

export default Footer;
