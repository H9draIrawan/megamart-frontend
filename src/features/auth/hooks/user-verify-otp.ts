import { useState } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { authService } from "../services/authService";
import authValidator from "../validators/auth.validator";
import { useNavigate } from "react-router-dom";

type formValues = {
	otp: string;
};

const resolver: Resolver<formValues> = (values) => {
	const { error, value } = authValidator.verifyOtpSchema.validate(values, {
		abortEarly: false,
	});

	if (!error) {
		return { values: value, errors: {} };
	}

	const errors: FieldErrors<formValues> = {};

	for (const detail of error.details) {
		const field = detail.path[0];
		const fieldError = {
			type: detail.type,
			message: detail.message,
		};

		if (field === "otp" && !errors.otp) {
			errors.otp = fieldError;
		}
	}

	return { values: {}, errors };
};

const useVerifyOtp = () => {
	const [serverError, setServerError] = useState<string | null>(null);
	const navigate = useNavigate();
	const form = useForm<formValues>({
		resolver: resolver,
		mode: "onChange",
		reValidateMode: "onChange",
		defaultValues: {
			otp: "",
		},
	});

	const handleSubmit = form.handleSubmit(async (values) => {
		setServerError(null);
		try {
			const response = await authService.verifyOtp(values);
			if (response?.data?.changeToken) {
				navigate("/auth/change-password", {
					state: response.data.changeToken,
				});
			} else navigate("/auth/login");
		} catch (error) {
			const message =
				error instanceof Error
					? error.message
					: "An unexpected error occurred.";
			setServerError(message);
		}
	});

	return {
		...form,
		handleSubmit,
		serverError,
	};
};

export default useVerifyOtp;
