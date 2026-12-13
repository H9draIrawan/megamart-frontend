import { useState } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { authService } from "../services/authService";
import authValidator from "../validators/auth.validator";

type formValues = {
	username: string;
	email: string;
	password: string;
};

const resolver: Resolver<formValues> = (values) => {
	const { error, value } = authValidator.registerSchema.validate(values, {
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
	const form = useForm<formValues>({
		resolver: resolver,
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

export default useRegister;
