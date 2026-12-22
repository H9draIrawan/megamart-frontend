import { Fragment } from "react";
import { Link, useLocation } from "react-router-dom";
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
		<Breadcrumb className="py-6 text-sm text-gray-500">
			<BreadcrumbList className="gap-2">
				<BreadcrumbItem>
					<BreadcrumbLink render={<Link to={"/"} />}>Home</BreadcrumbLink>
				</BreadcrumbItem>
				{segments.map((segment, index) => {
					const label = decodeURIComponent(segment)
						.replace(/[-_]/g, " ")
						.replace(/\b\w/g, (letter) => letter.toUpperCase());
					const path = `/${segments.slice(0, index + 1).join("/")}`;
					const isCurrent = index === segments.length - 1;

					return (
						<Fragment key={path}>
							<BreadcrumbSeparator className="text-gray-300">
								/
							</BreadcrumbSeparator>
							<BreadcrumbItem>
								{isCurrent ? (
									<BreadcrumbPage className="font-medium text-gray-900">
										{label}
									</BreadcrumbPage>
								) : (
									<BreadcrumbLink render={<Link to={path} />}>
										{label}
									</BreadcrumbLink>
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
