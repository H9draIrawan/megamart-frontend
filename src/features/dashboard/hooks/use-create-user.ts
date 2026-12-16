import { useState } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import userValidator from "../validators/user.validator";
import { userService } from "../services/userService";

type formValues = {
	username: string;
	email: string;
	password: string;
	phone : string;
	address: string;
	city: string;
	postalCode: string;
	countryCode: string;
	role: string;
};

const resolver: Resolver<formValues> = (values) => {
	const { error, value } = userValidator.createSchema.validate(values, {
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
		} else if (field === "address" && !errors.address) {
			errors.address = fieldError;
		}
	}

	return { values: {}, errors };
};

const useCreateUser = () => {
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
			await userService.createUser(values);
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

export default useCreateUser;
