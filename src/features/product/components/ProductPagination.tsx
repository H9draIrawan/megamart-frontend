import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";

type ProductPaginationProps = {
	currentPage: number;
	pageCount: number;
	onPageChange: (page: number) => void;
};

function ProductPagination({
	currentPage,
	pageCount,
	onPageChange,
}: ProductPaginationProps) {
	if (pageCount <= 1) return null;

	return (
		<Pagination className="mt-8">
			<PaginationContent>
				{currentPage > 1 && (
					<PaginationItem>
						<PaginationPrevious
							href="#"
							onClick={(event) => {
								event.preventDefault();
								onPageChange(currentPage - 1);
							}}
						/>
					</PaginationItem>
				)}

				{Array.from({ length: pageCount }, (_, index) => index + 1).map(
					(page) => (
						<PaginationItem key={page}>
							<PaginationLink
								href="#"
								isActive={page === currentPage}
								aria-label={`Go to page ${page}`}
								onClick={(event) => {
									event.preventDefault();
									onPageChange(page);
								}}
							>
								{page}
							</PaginationLink>
						</PaginationItem>
					),
				)}

				{currentPage < pageCount && (
					<PaginationItem>
						<PaginationNext
							href="#"
							onClick={(event) => {
								event.preventDefault();
								onPageChange(currentPage + 1);
							}}
						/>
					</PaginationItem>
				)}
			</PaginationContent>
		</Pagination>
	);
}

export default ProductPagination;
