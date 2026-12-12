import { Fragment } from "react";
import { useLocation } from "react-router-dom";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb.tsx";

function ProductHeader() {
	const { pathname } = useLocation();
	const segments = pathname.split("/").filter(Boolean);

	return (
		<Breadcrumb className="py-3 text-sm text-gray-500">
			<BreadcrumbList className="gap-2">
				<BreadcrumbItem>
					<BreadcrumbLink href="/">Beranda</BreadcrumbLink>
				</BreadcrumbItem>
				{segments.map((segment, index) => {
					const label = decodeURIComponent(segment)
						.replace(/[-_]/g, " ")
						.replace(/\b\w/g, (letter) => letter.toUpperCase());
					const href = `/${segments.slice(0, index + 1).join("/")}`;
					const isCurrent = index === segments.length - 1;

					return (
						<Fragment key={href}>
							<BreadcrumbSeparator className="text-gray-300">
								/
							</BreadcrumbSeparator>
							<BreadcrumbItem>
								{isCurrent ? (
									<BreadcrumbPage className="font-medium text-gray-900">
										{label}
									</BreadcrumbPage>
								) : (
									<BreadcrumbLink href={href}>{label}</BreadcrumbLink>
								)}
							</BreadcrumbItem>
						</Fragment>
					);
				})}
			</BreadcrumbList>
		</Breadcrumb>
	);
}

export default ProductHeader;
