import { userService } from "@/services/userService";
import { loadedUser } from "@/stores/userSlice";
import { useState } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authService";
import authValidator from "../validators/auth.validator";

type formValues = {
	email: string;
	password: string;
	rememberMe: boolean;
};

const resolver: Resolver<formValues> = (values) => {
	console.log(values)
	const { error, value } = authValidator.loginSchema.validate(values, {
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
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const form = useForm<formValues>({
		resolver: resolver,
		mode: "onChange",
		reValidateMode: "onChange",
		defaultValues: {
			email: "",
			password: "",
			rememberMe: false,
		},
	});

	const handleSubmit = form.handleSubmit(async (values) => {
		setServerError(null);
		try {
			await authService.login(values);
			const user = await userService.getUserByMe();
			dispatch(loadedUser(user));
			navigate("/products", { replace: true });
		} catch (error) {
			const message =
				error instanceof Error
					? error.message
					: "An unexpected error occurred.";
			if (message === "User not active") {
				navigate("/auth/choose-user", { state: "activate-user" });
				return;
			}
			setServerError(message);
		}
	});

	return {
		...form,
		handleSubmit,
		serverError,
	};
};

export default useLogin;
