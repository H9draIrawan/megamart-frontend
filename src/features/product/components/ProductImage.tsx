import { env } from "@/config/env";
import { ImageOff } from "lucide-react";

type ProductImageProps = {
	src?: string;
	alt: string;
};

function ProductImage({ src, alt }: ProductImageProps) {
	return (
		<div className="relative flex aspect-square items-center justify-center overflow-hidden">
			{src ? (
				<img
					src={`${env.apiUrl}${src}`}
					alt={alt}
					className="size-full object-contain"
				/>
			) : (
				<div className="flex flex-col items-center gap-3 text-gray-400">
					<ImageOff className="size-12" aria-hidden="true" />
					<span className="text-sm">Image unavailable</span>
				</div>
			)}
		</div>
	);
}

export default ProductImage;
