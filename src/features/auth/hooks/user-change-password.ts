import { useState } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { authService } from "../services/authService";
import authValidator from "../validators/auth.validator";
import { useNavigate } from "react-router-dom";

type formValues = {
	password: string;
	confirmPassword: string;
	changeToken: string;
};

const resolver: Resolver<formValues> = (values) => {
	const { error, value } = authValidator.changePasswordSchema.validate(values, {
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

		if (field === "password" && !errors.password) {
			errors.password = fieldError;
		} else if (field === "confirmPassword" && !errors.confirmPassword) {
			errors.confirmPassword = fieldError;
		} else if (field === "changeToken" && !errors.changeToken) {
			errors.changeToken = fieldError;
		}
	}

	return { values: {}, errors };
};

const useChangePassword = (state : string) => {
	const [serverError, setServerError] = useState<string | null>(null);
	const navigate = useNavigate();
	const form = useForm<formValues>({
		resolver: resolver,
		mode: "onChange",
		reValidateMode: "onChange",
		defaultValues: {
			password: "",
			confirmPassword: "",
			changeToken: state,
		},
	});

	const handleSubmit = form.handleSubmit(async (values) => {
		setServerError(null);
		try {
			await authService.changePassword(values);
			navigate("/auth/login");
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

export default useChangePassword;
