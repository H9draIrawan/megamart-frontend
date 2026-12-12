import {
	Globe2,
	KeyRound,
	MapPin,
	Mail,
	Phone,
	ShieldCheck,
	UserRound,
} from "lucide-react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import DashboardFooter from "../components/DashboardFooter";
import DashboardHeader from "../components/DashboardHeader";
import DashboardSidebar from "../components/DashboardSidebar";
import FormDetails from "../components/FormDetails";
import FormField from "../components/FormField";
import UploadField from "../components/UploadField";

function UpdateUserPage() {
	return (
		<SidebarProvider className="min-h-screen bg-[#f5f5f5]">
			<DashboardSidebar />
			<SidebarInset className="min-w-0 gap-3 bg-transparent px-2.5 py-2.5 text-[12px] sm:px-3.75 sm:py-3.5">
				<DashboardHeader />
				<main className="flex-1">
					<div className="mb-3 flex items-center gap-2">
						<h1 className="text-[12px] font-semibold text-[#252525]">
							Update User
						</h1>
					</div>

					<section className="border border-slate-100 bg-white p-3 shadow-sm sm:p-4">
						<FormDetails submitLabel="Save Changes">
							<div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(200px,0.8fr)]">
								<div className="space-y-3">
									<FormField id="username" label="Username" icon={UserRound}>
										<Input
											id="username"
											name="username"
											autoComplete="username"
											defaultValue="alex.morgan"
											placeholder="Enter username"
											className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
										/>
									</FormField>

									<FormField id="email" label="Email" icon={Mail}>
										<Input
											id="email"
											name="email"
											type="email"
											autoComplete="email"
											defaultValue="alex.morgan@example.com"
											placeholder="Enter email address"
											className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
										/>
									</FormField>

									<FormField id="password" label="Password" icon={KeyRound}>
										<Input
											id="password"
											name="password"
											type="password"
											autoComplete="new-password"
											placeholder="Leave blank to keep current password"
											className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
										/>
									</FormField>
								</div>

								<UploadField
									id="avatar"
									name="avatar"
									label="Avatar"
									accept="image/*"
									helperText="PNG, JPG, or WEBP"
									dropzoneClassName="min-h-40"
								/>
							</div>

							<FormField id="address" label="Address">
								<Textarea
									id="address"
									name="address"
									autoComplete="street-address"
									defaultValue="123 Market Street"
									placeholder="Enter street address"
									className="min-h-16 resize-y rounded-lg border-slate-200 text-[10px] shadow-none placeholder:text-slate-400"
								/>
							</FormField>

							<div className="grid gap-3 sm:grid-cols-2">
								<FormField id="city" label="City" icon={MapPin}>
									<Input
										id="city"
										name="city"
										autoComplete="address-level2"
										defaultValue="Jakarta"
										placeholder="Enter city"
										className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
									/>
								</FormField>
								<FormField id="postal-code" label="Postal Code">
									<Input
										id="postal-code"
										name="postalCode"
										autoComplete="postal-code"
										defaultValue="10110"
										placeholder="Enter postal code"
										className="h-9 rounded-lg border-slate-200 text-[10px] shadow-none placeholder:text-slate-400"
									/>
								</FormField>
							</div>

							<div className="grid gap-3 sm:grid-cols-2">
								<FormField id="country-code" label="Country Code" icon={Globe2}>
									<Input
										id="country-code"
										name="countryCode"
										type="tel"
										inputMode="tel"
										defaultValue="+62"
										placeholder="e.g. +62"
										maxLength={5}
										className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
									/>
								</FormField>
								<FormField id="phone-number" label="Phone Number" icon={Phone}>
									<Input
										id="phone-number"
										name="phoneNumber"
										type="tel"
										autoComplete="tel-national"
										defaultValue="81234567890"
										placeholder="Enter phone number"
										className="h-9 rounded-lg border-slate-200 pl-8 text-[10px] shadow-none placeholder:text-slate-400"
									/>
								</FormField>
							</div>

							<FormField id="role" label="Role" icon={ShieldCheck}>
								<select
									id="role"
									name="role"
									defaultValue="user"
									className="h-9 w-full appearance-none rounded-lg border border-slate-200 bg-transparent pl-8 pr-3 text-[10px] text-slate-500 outline-none transition focus-visible:border-blue-400 focus-visible:ring-3 focus-visible:ring-blue-500/15"
								>
									<option value="user">User</option>
									<option value="admin">Admin</option>
								</select>
							</FormField>
						</FormDetails>
					</section>
				</main>
				<DashboardFooter />
			</SidebarInset>
		</SidebarProvider>
	);
}

export default UpdateUserPage;
