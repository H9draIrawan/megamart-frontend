import { Input } from "@/components/ui/input";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Textarea } from "@/components/ui/textarea";
import { Barcode, Boxes, Folder, Package, Percent, Tag } from "lucide-react";
import type { CSSProperties } from "react";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import FormDetails from "../components/FormDetails";
import FormField from "../components/FormField";
import UploadField from "../components/UploadField";

function CreateProductPage() {
	return (
		<SidebarProvider
			className="min-h-screen bg-[#f5f5f5]"
			style={{ "--sidebar-width": "10rem" } as CSSProperties}
		>
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<main className="flex-1">
					<div className="mb-3 flex items-center gap-2">
						<h1 className="text-[12px] font-semibold text-[#252525]">
							Add Product
						</h1>
					</div>

					<section className="border border-slate-100 bg-white p-3 shadow-sm sm:p-4">
						<FormDetails submitLabel="Create Product">
							<FormField id="product-name" label="Product Name" icon={Package}>
								<Input
									id="product-name"
									name="name"
									placeholder="Enter product name"
									className="h-9 rounded-lg border-slate-200 pl-8 text-sm shadow-none placeholder:text-slate-400"
								/>
							</FormField>

							<div className="grid gap-3 sm:grid-cols-2">
								<FormField id="sku" label="SKU" icon={Barcode}>
									<Input
										id="sku"
										name="sku"
										placeholder="Enter SKU"
										className="h-9 rounded-lg border-slate-200 pl-8 text-sm shadow-none placeholder:text-slate-400"
									/>
								</FormField>
								<FormField id="category" label="Category" icon={Folder}>
									<select
										id="category"
										name="category"
										defaultValue=""
										className="h-9 w-full appearance-none rounded-lg border border-slate-200 bg-transparent pl-8 pr-3 text-sm text-slate-500 outline-none transition focus-visible:border-blue-400 focus-visible:ring-3 focus-visible:ring-blue-500/15"
									>
										<option value="" disabled>
											Select a category
										</option>
										<option value="food & drink">Food & Drink </option>
										<option value="household & kitchen">
											Household & Kitchen
										</option>
										<option value="fashion">Fashion</option>
										<option value="electronic">Electronic </option>
										<option value="gadgets & accessories">
											Gadgets & Accessories
										</option>
										<option value="beauty & selfcare">Beauty & Selfcare</option>
										<option value="health">Health</option>
										<option value="sports & outdoors">Sports & Outdoors</option>
										<option value="toys & hobbies">Toys & Hobbies</option>
										<option value="furniture & decor">Furniture & Decor</option>
										<option value="books & stationery">
											Books & Stationery
										</option>
										<option value="babies & children">Babies & Children</option>
										<option value="automotive">Automotive</option>
										<option value="pet">Pet</option>
										<option value="office supplies">Office Supplies</option>
										<option value="other">Other</option>
									</select>
								</FormField>
							</div>

							<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
								<FormField id="price" label="Price" icon={Tag}>
									<Input
										id="price"
										name="price"
										type="number"
										min="0"
										step="0.01"
										placeholder="Enter price"
										className="h-9 rounded-lg border-slate-200 pl-8 text-sm shadow-none placeholder:text-slate-400"
									/>
								</FormField>
								<FormField id="discount" label="Discount" icon={Percent}>
									<Input
										id="discount"
										name="discount"
										type="number"
										min="0"
										max="100"
										step="1"
										placeholder="Enter discount percentage"
										className="h-9 rounded-lg border-slate-200 pl-8 text-sm shadow-none placeholder:text-slate-400"
									/>
								</FormField>
								<FormField id="stock" label="Stock" icon={Boxes}>
									<Input
										id="stock"
										name="stock"
										type="number"
										min="0"
										step="1"
										placeholder="Enter stock quantity"
										className="h-9 rounded-lg border-slate-200 pl-8 text-sm shadow-none placeholder:text-slate-400"
									/>
								</FormField>
							</div>

							<UploadField
								id="image"
								name="image"
								label="Image"
								accept="image/png,image/jpeg,image/webp"
							/>

							<FormField id="product-description" label="Description">
								<Textarea
									id="product-description"
									name="description"
									placeholder="Enter product description"
									className="min-h-20 resize-y rounded-lg border-slate-200 text-sm shadow-none placeholder:text-slate-400"
								/>
							</FormField>
						</FormDetails>
					</section>
				</main>
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default CreateProductPage;
