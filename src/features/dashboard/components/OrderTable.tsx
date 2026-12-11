interface Project {
	name: string;
	date: string;
	amount: string;
	status: string;
	avatar: string;
}

interface OrderTableProps {
	orders: Project[];
}

function OrderTable({ orders }: OrderTableProps) {
	return (
		<section className="h-47 overflow-auto rounded-[13px] bg-white p-2.5 lg:h-57.5 lg:p-3.5">
			<div className="flex h-4.25 items-center justify-between">
				<span className="text-[9px] font-semibold text-[#00b9bd]">
					Projects
				</span>
				<span className="rounded-[7px] bg-[#f3f3f3] px-1.75 py-0.75 text-[10px] text-[#444]">
					···
				</span>
			</div>
			<table className="mt-1.25 w-full border-separate border-spacing-y-1 text-[7px] lg:border-spacing-y-1.25 lg:text-[9px]">
				<thead>
					<tr>
						<th className="px-1.75 pb-0.5 text-left font-normal text-[#999]">
							Manager
						</th>
						<th className="px-1.75 pb-0.5 text-left font-normal text-[#999]">
							Date
						</th>
						<th className="px-1.75 pb-0.5 text-left font-normal text-[#999]">
							Amount
						</th>
						<th className="px-1.75 pb-0.5 text-left font-normal text-[#999]">
							Status
						</th>
					</tr>
				</thead>
				<tbody>
					{orders.map((order) => (
						<tr
							key={order.name}
							className="odd:[&_td]:bg-[#f6f6f6] even:[&_td]:bg-[#fbfbfb]"
						>
							<td className="whitespace-nowrap rounded-l-[8px] px-1.75 py-1 lg:px-2.25 lg:py-1.5">
								<span className="flex items-center gap-1.25">
									<span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[#dce7f0] text-[9px]">
										{order.avatar}
									</span>
									{order.name}
								</span>
							</td>
							<td className="whitespace-nowrap px-1.75 py-1 lg:px-2.25 lg:py-1.5">
								{order.date}
							</td>
							<td className="whitespace-nowrap px-1.75 py-1 lg:px-2.25 lg:py-1.5">
								{order.amount}
							</td>
							<td className="whitespace-nowrap rounded-r-[8px] px-1.75 py-1 lg:px-2.25 lg:py-1.5">
								<span
									className={`inline-block rounded-[8px] px-1.5 py-0.5 ${
										order.status === "Complete"
											? "bg-[#d9f7e6] text-[#20a85b]"
											: order.status === "Pending"
												? "bg-[#dbeaff] text-[#2582eb]"
												: order.status === "Approved"
													? "bg-[#fff0c8] text-[#cf9700]"
													: order.status === "Rejected"
														? "bg-[#eee] text-[#888]"
														: "bg-[#f1ddff] text-[#a537df]"
									}`}
								>
									{order.status}
								</span>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</section>
	);
}

export default OrderTable;
