import { useState } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { authService } from "../services/authService";
import authValidator from "../validators/auth.validator";
import { useNavigate } from "react-router-dom";

type formValues = {
	email: string;
	purpose: string;
};

const resolver: Resolver<formValues> = (values) => {
	console.log(values)
	const { error, value } = authValidator.resendOtpSchema.validate(values, {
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

const useResendOtp = (state : string) => {
	const [serverError, setServerError] = useState<string | null>(null);
	const navigate = useNavigate();
	const form = useForm<formValues>({
		resolver: resolver,
		mode: "onChange",
		reValidateMode: "onChange",
		defaultValues: {
			email: "",
			purpose: state,
		},
	});

	const handleSubmit = form.handleSubmit(async (values) => {
		setServerError(null);
		try {
			await authService.resendOtp(values);
			navigate("/auth/verification");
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

export default useResendOtp;
