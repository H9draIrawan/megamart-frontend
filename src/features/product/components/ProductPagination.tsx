import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";

interface ProductPaginationProps {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}

function ProductPagination({
	currentPage,
	totalPages,
	onPageChange,
}: ProductPaginationProps) {
	if (totalPages <= 1) return null;

	const visiblePageCount = Math.min(totalPages, 5);
	const firstPage = Math.max(
		1,
		Math.min(currentPage - 2, totalPages - visiblePageCount + 1),
	);
	const pages = Array.from(
		{ length: visiblePageCount },
		(_, index) => firstPage + index,
	);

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

				{pages.map((page) => (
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
				))}

				{currentPage < totalPages && (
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
