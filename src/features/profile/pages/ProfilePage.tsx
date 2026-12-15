import { useSelector } from "react-redux";
import Footer from "@/layouts/Footer";
import Header from "@/layouts/Header";
import type { RootState } from "@/stores/store";
import ProfileSetting from "../components/ProfileSetting";
import ProfileSidebar from "../components/ProfileSidebar";

function ProfilePage() {
	const user = useSelector((state: RootState) => state.userReducer.user);

	return (
		<div className="min-h-screen bg-white text-slate-950">
			<Header />
			<main className="mx-auto min-h-170 max-w-7xl">
				<h1 className="border-b border-slate-200 px-4 py-3 text-[17px] font-medium sm:px-6">
					Account Settings
				</h1>

				<div className="grid md:grid-cols-[170px_minmax(0,auto)]">
					<ProfileSidebar />
					<ProfileSetting data={user} />
				</div>
			</main>
			<Footer />
		</div>
	);
}

export default ProfilePage;
