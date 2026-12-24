import { env } from "@/config/env";
import axios, { type AxiosRequestConfig } from "axios";

export interface ApiRequestOptions extends AxiosRequestConfig {}

export const requestApi = async (
	endpoint: string,
	options: ApiRequestOptions,
) => {
	try {
		const response = await axios.request({
			...options,
			url: `${env.apiUrl}/api/v1${endpoint}`,
			withCredentials: true,
			headers: {
				...(options.data instanceof FormData
					? {}
					: { "Content-Type": "application/json" }),
				"ngrok-skip-browser-warning": "true",
				...options.headers,
			},
		});

		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				error.response?.data?.message ??
					`Request failed with status ${error.response?.status ?? 500}`,
			);
		}

		throw error;
	}
};
