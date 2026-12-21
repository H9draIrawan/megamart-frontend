import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Button } from "@base-ui/react";
import {
	BuildingComplex,
	Globe,
	KeyRound,
	Mail,
	Map,
	Phone,
	ShieldCheck,
	UserRound,
} from "lucide-react";
import type { CSSProperties } from "react";
import { Controller } from "react-hook-form";
import { useLocation } from "react-router-dom";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardMain from "../components/DashboardMain";
import DashboardSidebar from "../components/DashboardSidebar";
import FormField from "../components/FormField";
import UploadField from "../components/UploadField";
import useUpdateUser from "../hooks/use-update-user";

function UpdateUserPage() {
	const { state } = useLocation();
	const {
		handleSubmit,
		control,
		formState: { isSubmitting },
		serverError,
	} = useUpdateUser(state);

	return (
		<SidebarProvider
			className="min-h-screen bg-[#f5f5f5]"
			style={{ "--sidebar-width": "10rem" } as CSSProperties}
		>
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<DashboardMain title="Update User">
					<form
						className="space-y-3 px-1 pb-1 pt-4 sm:px-2"
						noValidate
						onSubmit={handleSubmit}
					>
						<div className="grid gap-3 sm:grid-cols-2">
							<div className="space-y-3">
								<Controller
									control={control}
									name="username"
									render={({ field, fieldState }) => (
										<FormField
											id="username"
											label="Username"
											icon={UserRound}
											name="username"
											placeholder="Enter username"
											field={field}
											error={fieldState.error?.message}
										/>
									)}
								/>
								<Controller
									control={control}
									name="email"
									render={({ field, fieldState }) => (
										<FormField
											id="email"
											label="Email"
											icon={Mail}
											name="email"
											placeholder="Enter email"
											field={field}
											error={fieldState.error?.message}
										/>
									)}
								/>

								<Controller
									control={control}
									name="password"
									render={({ field, fieldState }) => (
										<FormField
											id="password"
											label="Password"
											icon={KeyRound}
											type="password"
											name="password"
											placeholder="Leave blank to keep current password"
											field={field}
											error={fieldState.error?.message}
										/>
									)}
								/>
							</div>

							<div className="flex min-h-24 flex-col sm:min-h-0">
								<div className="flex flex-1 items-center justify-center">
									<Controller
										control={control}
										name="avatar"
										render={({ field }) => (
											<UploadField
												id="avatar"
												name="avatar"
												label="Profile photo"
												variant="avatar"
												file={field.value}
												onChange={field.onChange}
											/>
										)}
									/>
								</div>
							</div>
						</div>

						<Controller
							control={control}
							name="address"
							render={({ field, fieldState }) => (
								<FormField
									id="address"
									label="Address"
									name="address"
									placeholder="Enter address"
									field={field}
									error={fieldState.error?.message}
									textarea
								/>
							)}
						/>

						<div className="grid gap-3 sm:grid-cols-2">
							<Controller
								control={control}
								name="city"
								render={({ field, fieldState }) => (
									<FormField
										id="city"
										label="City"
										icon={BuildingComplex}
										name="city"
										placeholder="Enter city"
										field={field}
										error={fieldState.error?.message}
									/>
								)}
							/>
							<Controller
								control={control}
								name="postal_code"
								render={({ field, fieldState }) => (
									<FormField
										id="postal code"
										label="Postal Code"
										icon={Map}
										name="postal code"
										placeholder="Enter postal code"
										field={field}
										error={fieldState.error?.message}
									/>
								)}
							/>
						</div>

						<div className="grid gap-3 sm:grid-cols-2">
							<Controller
								control={control}
								name="country_code"
								render={({ field, fieldState }) => (
									<FormField
										id="country code"
										label="Country Code"
										icon={Globe}
										name="country code"
										placeholder="Enter country code"
										field={field}
										error={fieldState.error?.message}
									/>
								)}
							/>

							<Controller
								control={control}
								name="phone"
								render={({ field, fieldState }) => (
									<FormField
										id="phone"
										label="Phone Number"
										icon={Phone}
										type="tel"
										name="phone"
										placeholder="Enter phone"
										field={field}
										error={fieldState.error?.message}
									/>
								)}
							/>
						</div>

						<Controller
							control={control}
							name="role"
							render={({ field, fieldState }) => (
								<FormField
									id="role"
									label="Role"
									icon={ShieldCheck}
									name="role"
									field={field}
									error={fieldState.error?.message}
								>
									<select
										id="role"
										name="role"
										value={field.value ?? ""}
										onChange={field.onChange}
										onBlur={field.onBlur}
										ref={field.ref}
										aria-invalid={Boolean(fieldState.error)}
										className="h-9 w-full appearance-none rounded-lg border border-slate-200 bg-transparent pl-8 pr-3 text-sm outline-none transition focus-visible:border-blue-400 focus-visible:ring-3 focus-visible:ring-blue-500/15"
									>
										<option value="customer">Customer</option>
										<option value="admin">Admin</option>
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
								{isSubmitting ? "Updating..." : "Update User"}
							</Button>
						</div>
					</form>
				</DashboardMain>
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default UpdateUserPage;
