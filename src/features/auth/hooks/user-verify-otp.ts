import { useState } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { authService } from "../services/authService";
import authValidator from "../validators/auth.validator";

type formValues = {
	email: string;
	purpose: string;
};

const resendOtpResolver: Resolver<formValues> = (values) => {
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

		if (field === "email" && !errors.email) {
			errors.email = fieldError;
		} else if (field === "purpose" && !errors.purpose) {
			errors.purpose = fieldError;
		}
	}

	return { values: {}, errors };
};

const useVerifyOtp = () => {
	const [serverError, setServerError] = useState<string | null>(null);
	const form = useForm<formValues>({
		resolver: resendOtpResolver,
		mode: "onChange",
		reValidateMode: "onChange",
		defaultValues: {
			email: "",
			purpose: "",
		},
	});

	const handleSubmit = form.handleSubmit(async (values) => {
		setServerError(null);
		try {
			await authService.verifyOtp(values);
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
