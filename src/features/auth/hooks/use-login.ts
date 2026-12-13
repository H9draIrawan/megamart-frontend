import { useState } from "react";
import {
	useForm,
	useFormState,
	type FieldErrors,
	type Resolver,
} from "react-hook-form";
import { authService } from "../services/authService";
import authValidator from "../validators/auth.validator";

export type LoginFormValues = {
	email: string;
	password: string;
	rememberMe: boolean;
};

const loginResolver: Resolver<LoginFormValues> = (values) => {
	const { error, value } = authValidator.loginSchema.validate(values, {
		abortEarly: false,
	});

	if (!error) {
		return { values: value, errors: {} };
	}

	const errors: FieldErrors<LoginFormValues> = {};

	for (const detail of error.details) {
		const field = detail.path[0];
		const fieldError = {
			type: detail.type,
			message: detail.message,
		};

		if (field === "email" && !errors.email) {
			errors.email = fieldError;
		} else if (field === "password" && !errors.password) {
			errors.password = fieldError;
		} else if (field === "rememberMe" && !errors.rememberMe) {
			errors.rememberMe = fieldError;
		}
	}

	return { values: {}, errors };
};

const useLogin = () => {
	const [serverError, setServerError] = useState<string | null>(null);
	const form = useForm<LoginFormValues>({
		resolver: loginResolver,
		mode: "onChange",
		reValidateMode: "onChange",
		defaultValues: {
			email: "",
			password: "",
			rememberMe: false,
		},
	});
	const { isSubmitting } = useFormState({
		control: form.control,
	});

	const handleSubmit = form.handleSubmit(async (values) => {
		setServerError(null);
		try {
			await authService.login(values);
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
		isSubmitting,
		serverError,
	};
};

export default useLogin;
