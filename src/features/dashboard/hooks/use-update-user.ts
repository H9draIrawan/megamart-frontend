import { useEffect, useState } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import userValidator from "../validators/user.validator";
import { userService } from "../services/userService";

type formValues = {
	id: string;
	username: string;
	email: string;
	password: string;
	phone: string;
	address: string;
	city: string;
	postal_code: string;
	country_code: string;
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
		} else if (field === "phone" && !errors.phone) {
			errors.phone = fieldError;
		} else if (field === "address" && !errors.address) {
			errors.address = fieldError;
		} else if (field === "city" && !errors.city) {
			errors.city = fieldError;
		} else if (field === "postalCode" && !errors.postal_code) {
			errors.postal_code = fieldError;
		} else if (field === "countryCode" && !errors.country_code) {
			errors.country_code = fieldError;
		} else if (field === "role" && !errors.role) {
			errors.role = fieldError;
		}
	}

	return { values: {}, errors };
};

const useUpdateUser = (state: string) => {
	const [serverError, setServerError] = useState<string | null>(null);
	const form = useForm<formValues>({
		resolver: resolver,
		mode: "onChange",
		reValidateMode: "onChange",
	});

	const handleSubmit = form.handleSubmit(async (values) => {
		setServerError(null);
		try {
			await userService.updateUser(values);
		} catch (error) {
			const message =
				error instanceof Error
					? error.message
					: "An unexpected error occurred.";
			setServerError(message);
		}
	});

	useEffect(() => {
		if (!state) return;

		const loadUser = async () => {
			setServerError(null);
			try {
				const result = await userService.getUser(state);
				form.setValues({
					username: result.username,
					email: result.email,
					phone: result.phone,
					address: result.address,
					city: result.city,
					postal_code: result.result.postal_code,
					country_code: result.country_code,
					role: result.role,
				});
			} catch (error) {
				const message =
					error instanceof Error
						? error.message
						: "An unexpected error occurred.";
				setServerError(message);
			}
		};

		void loadUser();
	}, [state]);

	return {
		...form,
		handleSubmit,
		serverError,
	};
};

export default useUpdateUser;
