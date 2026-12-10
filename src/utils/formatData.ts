export const formatPrice = (value: number | string): string => {
	const amount = typeof value === "number" ? value : Number(value);

	if (!Number.isFinite(amount)) return "Rp0";

	return new Intl.NumberFormat("id-ID", {
		style: "currency",
		currency: "IDR",
		maximumFractionDigits: 0,
	}).format(amount);
};

export const formatDate = (value: Date | string | number): string => {
	const date = value instanceof Date ? value : new Date(value);

	if (Number.isNaN(date.getTime())) return "-";

	return new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(date);
};

export const formatDateTime = (value: Date | string | number): string => {
	const date = value instanceof Date ? value : new Date(value);

	if (Number.isNaN(date.getTime())) return "-";

	return new Intl.DateTimeFormat("id-ID", {
		dateStyle: "long",
		timeStyle: "short",
	}).format(date);
};
