import { Barcode, Boxes, Folder, Package, Percent, Tag } from "lucide-react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import FormDetails from "../components/FormDetails";
import FormField from "../components/FormField";
import UploadField from "../components/UploadField";

function UpdateProductPage() {
	return (
		<SidebarProvider className="min-h-screen bg-[#f5f5f5]">
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<main className="flex-1">
					<div className="mb-3 flex items-center gap-2">
						<h1 className="text-[12px] font-semibold text-[#252525]">
							Update Product
						</h1>
					</div>

					<section className="border border-slate-100 bg-white p-3 shadow-sm sm:p-4">
						<FormDetails submitLabel="Save Changes">
							<FormField id="product-name" label="Product Name" icon={Package}>
								<Input
									id="product-name"
									name="name"
									defaultValue="Apple iPhone 15 Pro Max"
									placeholder="Enter product name"
									className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
								/>
							</FormField>

							<div className="grid gap-3 sm:grid-cols-2">
								<FormField id="sku" label="SKU" icon={Barcode}>
									<Input
										id="sku"
										name="sku"
										defaultValue="PRD-1001"
										placeholder="Enter SKU"
										className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
									/>
								</FormField>
								<FormField id="category" label="Category" icon={Folder}>
									<select
										id="category"
										name="category"
										defaultValue="Smartphones"
										className="h-9 w-full appearance-none rounded-lg border border-slate-200 bg-transparent pl-8 pr-3 text-[10px] text-slate-500 outline-none transition focus-visible:border-blue-400 focus-visible:ring-3 focus-visible:ring-blue-500/15"
									>
										<option value="Smartphones">Smartphones</option>
										<option value="Audio">Audio</option>
										<option value="Wearables">Wearables</option>
										<option value="Cameras">Cameras</option>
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
										defaultValue="1099"
										placeholder="Enter price"
										className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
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
										defaultValue="8"
										placeholder="Enter discount percentage"
										className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
									/>
								</FormField>
								<FormField id="stock" label="Stock" icon={Boxes}>
									<Input
										id="stock"
										name="stock"
										type="number"
										min="0"
										step="1"
										defaultValue="24"
										placeholder="Enter stock quantity"
										className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
									/>
								</FormField>
							</div>

							<FormField id="product-description" label="Description">
								<Textarea
									id="product-description"
									name="description"
									defaultValue="Premium smartphone with an advanced camera system."
									placeholder="Enter product description"
									className="min-h-20 resize-y rounded-lg border-slate-200 text-[10px] shadow-none placeholder:text-slate-400"
								/>
							</FormField>

							<UploadField
								id="product-image"
								name="image"
								label="Product Image"
								accept="image/*"
								helperText="PNG, JPG, or WEBP"
							/>
						</FormDetails>
					</section>
				</main>
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default UpdateProductPage;
