import { useState } from "react";
import { Trash } from "lucide-react";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import SecuritySetting from "../components/SecuritySetting";
import SettingSidebar from "../components/SettingSidebar";
import PopoverAction from "../components/PopoverAction";

function SecurityPage() {
	const [deleteNotice, setDeleteNotice] = useState("");

	function handleDeleteConfirm() {
		setDeleteNotice("Account deletion is not connected yet.");
	}

	return (
		<div className="min-h-screen bg-white text-slate-950">
			<Header />
			<main className="mx-auto min-h-170 max-w-7xl">
				<h1 className="border-b border-slate-200 px-4 py-3 text-[17px] font-medium sm:px-6">
					Account
				</h1>

				<div className="grid md:grid-cols-[170px_minmax(0,auto)]">
					<SettingSidebar />
					<section className="w-full px-4 py-5 sm:px-6 md:px-8">
						<div className="mx-auto w-full max-w-4xl space-y-5">
							<SecuritySetting />
							<PopoverAction
								title="Delete account"
								description="Permanently remove your account and personal data. This action cannot be undone."
								actionLabel="Delete account"
								confirmTitle="Delete your account?"
								confirmDescription={
									<p>
										This permanently removes your account and its data. You
										won't be able to undo this action.
									</p>
								}
								confirmLabel="Confirm deletion"
								icon={Trash}
								notice={deleteNotice}
								onOpen={() => setDeleteNotice("")}
								onConfirm={handleDeleteConfirm}
							/>
						</div>
					</section>
				</div>
			</main>
			<Footer />
		</div>
	);
}

export default SecurityPage;
