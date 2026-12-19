import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
} from "@/components/ui/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface TablePaginationProps {
	currentPage: number;
	totalPages: number;
	onPageChange?: (page: number) => void;
}

function TablePagination({
	currentPage,
	totalPages,
	onPageChange,
}: TablePaginationProps) {
	const visiblePageCount = Math.min(totalPages, 5);
	const firstVisiblePage = Math.max(
		1,
		Math.min(currentPage - 2, totalPages - visiblePageCount + 1),
	);
	const visiblePages = Array.from(
		{ length: visiblePageCount },
		(_, index) => firstVisiblePage + index,
	);

	const goToPage = (page: number) => {
		if (page >= 1 && page <= totalPages) {
			onPageChange?.(page);
		}
	};

	return (
		<Pagination
			aria-label="Table pagination"
			className="h-16 justify-end pr-5 text-slate-500"
		>
			<PaginationContent>
				<PaginationItem>
					<PaginationLink
						aria-label="Previous page"
						aria-disabled={currentPage <= 1}
						className="size-8 rounded-md p-0 hover:bg-slate-100 aria-disabled:pointer-events-none aria-disabled:opacity-40"
						href="#"
						onClick={(event) => {
							event.preventDefault();
							goToPage(currentPage - 1);
						}}
					>
						<ChevronLeft size={16} />
					</PaginationLink>
				</PaginationItem>
				{visiblePages.map((page) => (
					<PaginationItem key={page}>
						<PaginationLink
							isActive={page === currentPage}
							className={`size-8 rounded-md p-0 ${page === currentPage ? "border-transparent bg-slate-100 font-medium text-slate-900 hover:bg-slate-100" : "text-slate-500 hover:bg-slate-100"}`}
							href="#"
							onClick={(event) => {
								event.preventDefault();
								goToPage(page);
							}}
						>
							{page}
						</PaginationLink>
					</PaginationItem>
				))}
				<PaginationItem>
					<PaginationLink
						aria-label="Next page"
						aria-disabled={currentPage >= totalPages}
						className="size-8 rounded-md p-0 hover:bg-slate-100 aria-disabled:pointer-events-none aria-disabled:opacity-40"
						href="#"
						onClick={(event) => {
							event.preventDefault();
							goToPage(currentPage + 1);
						}}
					>
						<ChevronRight size={16} />
					</PaginationLink>
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
}

export default TablePagination;
