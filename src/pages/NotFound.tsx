import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

function NotFound() {
	const navigate = useNavigate();

	return (
		<div className="flex min-h-screen items-center justify-center bg-slate-900 px-4">
			<Card className="w-full max-w-md border-white/10 bg-slate-950 py-10 text-center text-white shadow-2xl">
				<CardHeader className="items-center">
					<div className="text-8xl font-black tracking-widest text-blue-500 drop-shadow-md">
						404
					</div>
					<CardTitle className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
						Page Not Found
					</CardTitle>
				</CardHeader>
				<CardContent className="flex flex-col items-center">
					<CardDescription className="max-w-md text-slate-400">
						Maaf, halaman yang Anda cari mungkin telah dihapus, diubah namanya,
						atau sementara tidak tersedia.
					</CardDescription>
					<Button
						type="button"
						size="lg"
						className="mt-8 bg-blue-600 px-6 text-white shadow-lg shadow-blue-950/40 hover:bg-blue-500"
						onClick={() => navigate("/")}
					>
						Kembali ke Beranda
					</Button>
				</CardContent>
			</Card>
		</div>
	);
}

export default NotFound;
