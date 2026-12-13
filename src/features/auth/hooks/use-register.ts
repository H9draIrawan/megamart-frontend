import { useState } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { authService } from "../services/authService";
import authValidator from "../validators/auth.validator";

export type RegisterFormValues = {
	username: string;
	email: string;
	password: string;
};

const registerResolver: Resolver<RegisterFormValues> = (values) => {
	const { error, value } = authValidator.registerSchema.validate(values, {
		abortEarly: false,
	});

	if (!error) {
		return { values: value, errors: {} };
	}

	const errors: FieldErrors<RegisterFormValues> = {};

	for (const detail of error.details) {
		const field = detail.path[0];
		const fieldError = {
			type: detail.type,
			message: detail.message,
		};

		if (field === "username" && !errors.username) {
			errors.username = fieldError;
		} else if (field === "email" && !errors.email) {
			errors.email = fieldError;
		} else if (field === "password" && !errors.password) {
			errors.password = fieldError;
		}
	}

	return { values: {}, errors };
};

const useRegister = () => {
	const [serverError, setServerError] = useState<string | null>(null);
	const form = useForm<RegisterFormValues>({
		resolver: registerResolver,
		mode: "onChange",
		reValidateMode: "onChange",
		defaultValues: {
			username: "",
			email: "",
			password: "",
		},
	});

	const handleSubmit = form.handleSubmit(async (values) => {
		setServerError(null);
		try {
			await authService.register(values);
		} catch (error) {
			setServerError(
				error instanceof Error
					? error.message
					: "An unexpected error occurred.",
			);
		}
	});

	return {
		...form,
		handleSubmit,
		serverError,
	};
};

export default useRegister;
