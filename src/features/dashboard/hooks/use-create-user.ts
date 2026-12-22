import { useState } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { userService } from "../services/userService";
import userValidator from "../validators/user.validator";

type formValues = {
	username: string;
	email: string;
	password: string;
	phone: string;
	address: string;
	city: string;
	postal_code: string;
	country_code: string;
	role: string;
	avatar?: File;
};

const resolver: Resolver<formValues> = (values) => {
	const { avatar, ...userValues } = values;
	const { error, value } = userValidator.createSchema.validate(userValues, {
		abortEarly: false,
	});

	if (!error) {
		return {
			values: { ...value, ...(avatar ? { avatar } : {}) },
			errors: {},
		};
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
		} else if (field === "postal_code" && !errors.postal_code) {
			errors.postal_code = fieldError;
		} else if (field === "country_code" && !errors.country_code) {
			errors.country_code = fieldError;
		} else if (field === "role" && !errors.role) {
			errors.role = fieldError;
		}
	}

	return { values: {}, errors };
};

const useCreateUser = () => {
	const [serverError, setServerError] = useState<string | null>(null);
	const navigate = useNavigate();
	const form = useForm<formValues>({
		resolver: resolver,
		mode: "onChange",
		reValidateMode: "onChange",
		defaultValues: {
			username: undefined,
			email: undefined,
			password: undefined,
			phone: undefined,
			address: undefined,
			city: undefined,
			postal_code: undefined,
			country_code: undefined,
			role: "customer",
			avatar: undefined,
		},
	});

	const handleSubmit = form.handleSubmit(async (values) => {
		setServerError(null);
		try {
			const { avatar, ...userData } = values;
			if (avatar) {
				const formData = new FormData();
				Object.entries(userData).forEach(([key, value]) =>
					formData.append(key, value),
				);
				formData.append("avatar", avatar);
				await userService.createUser(formData);
			} else {
				await userService.createUser(userData);
			}
			navigate(-1);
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
