import CardCategory from "../components/CardCategory";
import CardEssential from "../components/CardEssential";
import CardProduct from "../components/CardProduct";
import Footer from "../../../layouts/Footer";
import Header from "../../../layouts/Header";

function HomePage() {
	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary) transition-colors">
			<Header />
			<main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:space-y-12 sm:py-10">
				<CardProduct />
				<CardCategory />
				<CardEssential />
			</main>
			<Footer />
		</div>
	);
}

export default HomePage;
