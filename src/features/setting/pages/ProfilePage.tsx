import { useSelector } from "react-redux";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import type { RootState } from "@/stores/store";
import ProfileSetting from "../components/ProfileSetting";
import SettingSidebar from "../components/SettingSidebar";

function ProfilePage() {
	const user = useSelector((state: RootState) => state.userReducer.user);

	return (
		<div className="min-h-screen bg-white text-slate-950">
			<Header />
			<main className="mx-auto min-h-170 max-w-7xl">
				<h1 className="border-b border-slate-200 px-4 py-3 text-[17px] font-medium sm:px-6">
					Account
				</h1>

				<div className="grid md:grid-cols-[170px_minmax(0,auto)]">
					<SettingSidebar />
					<section className="w-full px-4 py-4 sm:px-6 md:px-8">
						<div className="mx-auto w-full max-w-4xl border border-slate-100 bg-white p-3 shadow-sm sm:p-4">
							<ProfileSetting data={user} />
						</div>
					</section>
				</div>
			</main>
			<Footer />
		</div>
	);
}

export default ProfilePage;
