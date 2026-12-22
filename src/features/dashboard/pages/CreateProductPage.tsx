import { Button } from "@/components/ui/button";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
	BadgeCheck,
	Barcode,
	Boxes,
	Folder,
	Package,
	Percent,
	Tag,
} from "lucide-react";
import type { CSSProperties } from "react";
import { Controller } from "react-hook-form";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardMain from "../components/DashboardMain";
import DashboardSidebar from "../components/DashboardSidebar";
import FormField from "../components/FormField";
import UploadField from "../components/UploadField";
import useCreateProduct from "../hooks/use-create-product";

function CreateProductPage() {
	const {
		handleSubmit,
		control,
		formState: { isSubmitting },
		serverError,
	} = useCreateProduct();

	return (
		<SidebarProvider
			className="min-h-screen bg-[#f5f5f5]"
			style={{ "--sidebar-width": "10rem" } as CSSProperties}
		>
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<DashboardMain title="Add Products">
					<form
						className="space-y-3 px-1 pb-1 pt-4 sm:px-2"
						noValidate
						onSubmit={handleSubmit}
					>
						<div className="grid gap-3 sm:grid-cols-2">
							<Controller
								control={control}
								name="name"
								render={({ field, fieldState }) => (
									<FormField
										id="name"
										label="Name"
										icon={Package}
										placeholder="Enter name"
										field={field}
										error={fieldState.error?.message}
									/>
								)}
							/>
							<Controller
								control={control}
								name="sku"
								render={({ field, fieldState }) => (
									<FormField
										id="sku"
										label="SKU"
										icon={Barcode}
										placeholder="Leave blank to generate sku"
										field={field}
										error={fieldState.error?.message}
									/>
								)}
							/>
						</div>

						<Controller
							control={control}
							name="category"
							render={({ field, fieldState }) => (
								<FormField
									id="category"
									label="Category"
									icon={Folder}
									placeholder="Enter category"
									field={field}
									error={fieldState.error?.message}
								>
									<select
										id="status"
										name="status"
										value={field.value ?? ""}
										onChange={field.onChange}
										onBlur={field.onBlur}
										ref={field.ref}
										aria-invalid={Boolean(fieldState.error)}
										className="h-9 w-full appearance-none rounded-lg border border-slate-200 bg-transparent pl-8 pr-3 text-sm outline-none transition focus-visible:border-blue-400 focus-visible:ring-3 focus-visible:ring-blue-500/15"
									>
										<option value={undefined}>None</option>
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
							)}
						/>
						<div className="grid gap-3 sm:grid-cols-3">
							<Controller
								control={control}
								name="price"
								render={({ field, fieldState }) => (
									<FormField
										id="price"
										type="number"
										label="Price"
										icon={Tag}
										placeholder="Enter price"
										field={field}
										error={fieldState.error?.message}
									/>
								)}
							/>
							<Controller
								control={control}
								name="discount"
								render={({ field, fieldState }) => (
									<FormField
										id="discount"
										type="number"
										label="Discount"
										icon={Percent}
										placeholder="Enter discount"
										field={field}
										error={fieldState.error?.message}
									/>
								)}
							/>
							<Controller
								control={control}
								name="stock"
								render={({ field, fieldState }) => (
									<FormField
										id="stock"
										type="number"
										label="Stock"
										icon={Boxes}
										placeholder="Enter stock"
										field={field}
										error={fieldState.error?.message}
									/>
								)}
							/>
						</div>
						<Controller
							control={control}
							name="description"
							render={({ field, fieldState }) => (
								<FormField
									id="description"
									label="Description"
									placeholder="Enter description"
									field={field}
									error={fieldState.error?.message}
									textarea
								/>
							)}
						/>
						<Controller
							control={control}
							name="image"
							render={({ field }) => (
								<UploadField
									id="image"
									name="image"
									label="Image"
									variant="image"
									accept="image/png,image/jpeg,image/webp"
									file={field.value}
									onChange={field.onChange}
								/>
							)}
						/>
						<Controller
							control={control}
							name="status"
							render={({ field, fieldState }) => (
								<FormField
									id="status"
									label="Status"
									icon={BadgeCheck}
									placeholder="Enter status"
									field={field}
									error={fieldState.error?.message}
								>
									<select
										id="status"
										name="status"
										value={field.value ?? ""}
										onChange={field.onChange}
										onBlur={field.onBlur}
										ref={field.ref}
										aria-invalid={Boolean(fieldState.error)}
										className="h-9 w-full appearance-none rounded-lg border border-slate-200 bg-transparent pl-8 pr-3 text-sm outline-none transition focus-visible:border-blue-400 focus-visible:ring-3 focus-visible:ring-blue-500/15"
									>
										<option value="draft">Draft</option>
										<option value="active">Active</option>
										<option value="inactive">Inactive</option>
										<option value="archived">Archived</option>
									</select>
								</FormField>
							)}
						/>
						{serverError && (
							<p role="alert" className="text-sm text-red-600">
								{serverError}
							</p>
						)}

						<div className="flex justify-end pt-1 sm:justify-start">
							<Button
								type="submit"
								disabled={isSubmitting}
								className="h-8 rounded-full bg-sky-600 px-5 text-sm font-medium text-white hover:bg-sky-700"
							>
								{isSubmitting ? "Creating..." : "Create Product"}
							</Button>
						</div>
					</form>
				</DashboardMain>
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default CreateProductPage;
