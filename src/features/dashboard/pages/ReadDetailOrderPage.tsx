import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import type { Order } from "@/types/order";
import { formatDateTime, formatPrice } from "@/utils/formatData";
import { LoaderCircle } from "lucide-react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useLocation, useParams } from "react-router-dom";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardMain from "../components/DashboardMain";
import DashboardSidebar from "../components/DashboardSidebar";
import { orderService } from "../services/orderService";

const statusColors: Record<string, string> = {
	unpaid: "bg-purple-50 text-purple-600",
	paid: "bg-green-50 text-green-600",
	delivery: "bg-blue-50 text-blue-600",
	success: "bg-orange-50 text-orange-600",
	failed: "bg-red-50 text-red-600",
};

function Detail({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div className="space-y-1">
			<dt className="text-sm text-slate-500">{label}</dt>
			<dd className="wrap-break-word font-medium text-slate-800">{children}</dd>
		</div>
	);
}

function ReadDetailOrderPage() {
	const { id } = useParams();
	const { state } = useLocation();
	const orderId = id ?? (typeof state === "string" ? state : "");
	const [order, setOrder] = useState<Order>();
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		let isMounted = true;

		if (!orderId) {
			setError("Order ID is missing.");
			setLoading(false);
			return;
		}

		const loadOrder = async () => {
			setLoading(true);
			setError("");
			try {
				const result = await orderService.getOrder(orderId);
				if (isMounted) setOrder(result.data);
			} catch (loadError) {
				if (isMounted) {
					setError(
						loadError instanceof Error
							? loadError.message
							: "Failed to load order details.",
					);
				}
			} finally {
				if (isMounted) setLoading(false);
			}
		};

		void loadOrder();
		return () => {
			isMounted = false;
		};
	}, [orderId]);

	return (
		<SidebarProvider
			className="min-h-screen bg-[#f5f5f5]"
			style={{ "--sidebar-width": "10rem" } as CSSProperties}
		>
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<DashboardMain title="Order Details">
					<div className="space-y-5 px-1 pb-1 pt-4 sm:px-2">
						{loading ? (
							<div
								className="flex min-h-48 items-center justify-center"
								role="status"
								aria-label="Loading order details"
							>
								<LoaderCircle className="size-10 animate-spin text-blue-600" />
							</div>
						) : error ? (
							<p
								role="alert"
								className="rounded-lg bg-red-50 p-4 text-sm text-red-700"
							>
								{error}
							</p>
						) : order ? (
							<div className="space-y-5">
								<section className="space-y-3">
									<h2 className="text-base font-semibold text-slate-800">
										Order information
									</h2>
									<dl className="grid gap-4 rounded-lg border border-slate-100 p-4 sm:grid-cols-2 lg:grid-cols-3">
										<Detail label="Order ID">
											{order.transaction_details.order_id}
										</Detail>
										<Detail label="Record ID">{order._id}</Detail>
										<Detail label="Gross amount">
											{formatPrice(order.transaction_details.gross_amount)}
										</Detail>
										<Detail label="Status">
											<span
												className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 uppercase ${statusColors[order.status] ?? "bg-slate-100 text-slate-600"}`}
											>
												<span className="size-1.5 rounded-full bg-current" />
												{order.status}
											</span>
										</Detail>
										<Detail label="Created">
											{formatDateTime(order.createdAt)}
										</Detail>
										<Detail label="Last updated">
											{formatDateTime(order.updatedAt)}
										</Detail>
									</dl>
								</section>

								<section className="space-y-3">
									<h2 className="text-base font-semibold text-slate-800">
										Customer and shipping
									</h2>
									<dl className="grid gap-4 rounded-lg border border-slate-100 p-4 sm:grid-cols-2 lg:grid-cols-3">
										<Detail label="Customer">
											{order.customer_details.username}
										</Detail>
										<Detail label="Email">
											{order.customer_details.email}
										</Detail>
										<Detail label="Phone">
											{order.customer_details.phone || "Not provided"}
										</Detail>
										<Detail label="Address">
											{order.customer_details.shipping_address.address}
										</Detail>
										<Detail label="City">
											{order.customer_details.shipping_address.city}
										</Detail>
										<Detail label="Postal code">
											{order.customer_details.shipping_address.postal_code}
										</Detail>
										<Detail label="Country code">
											{order.customer_details.shipping_address.country_code}
										</Detail>
									</dl>
								</section>

								<section className="space-y-3">
									<h2 className="text-base font-semibold text-slate-800">
										Items
									</h2>
									<div className="overflow-x-auto rounded-lg border border-slate-100">
										<table className="w-full min-w-200 text-left text-sm">
											<thead className="bg-slate-50 text-slate-600">
												<tr>
													<th className="px-4 py-3 font-medium">Product</th>
													<th className="px-4 py-3 font-medium">Product ID</th>
													<th className="px-4 py-3 font-medium">Product URL</th>
													<th className="px-4 py-3 font-medium">Category</th>
													<th className="px-4 py-3 font-medium">Merchant</th>
													<th className="px-4 py-3 text-right font-medium">
														Price
													</th>
													<th className="px-4 py-3 text-right font-medium">
														Quantity
													</th>
													<th className="px-4 py-3 text-right font-medium">
														Subtotal
													</th>
												</tr>
											</thead>
											<tbody className="divide-y divide-slate-100">
												{order.item_details.map((item) => (
													<tr key={item.id}>
														<td className="px-4 py-3 font-medium text-slate-800">
															{item.name}
														</td>
														<td className="px-4 py-3">{item.id}</td>
														<td className="max-w-48 break-all px-4 py-3">
															{item.url}
														</td>
														<td className="px-4 py-3">{item.category}</td>
														<td className="px-4 py-3">{item.merchant_name}</td>
														<td className="px-4 py-3 text-right">
															{formatPrice(item.price)}
														</td>
														<td className="px-4 py-3 text-right">
															{item.quantity}
														</td>
														<td className="px-4 py-3 text-right font-medium">
															{formatPrice(item.price * item.quantity)}
														</td>
													</tr>
												))}
											</tbody>
										</table>
									</div>
								</section>
							</div>
						) : (
							<p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
								Order details are unavailable.
							</p>
						)}
					</div>
				</DashboardMain>
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default ReadDetailOrderPage;
