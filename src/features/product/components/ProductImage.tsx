type ProductImageProps = {
	src: string;
	alt: string;
};

function ProductImage({ src, alt }: ProductImageProps) {
	return (
		<div className="mx-auto flex items-center justify-center overflow-hidden bg-[#dfe1e5]">
			<img src={src} alt={alt} className="h-full w-full object-contain" />
		</div>
	);
}

export default ProductImage;
