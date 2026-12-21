import { useEffect, useState } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { productService } from "../services/productService";
import productValidator from "../validators/product.validator";

type formValues = {
	id: string;
	name: string;
	sku: string;
	description: string;
	category: string;
	stock: number;
	price: number;
	discount: number;
	image?: File | string;
	status: string;
};

const resolver: Resolver<formValues> = (values) => {
	const { image, ...productValues } = values;
	const { error, value } = productValidator.updateSchema.validate(
		productValues,
		{
			abortEarly: false,
		},
	);

	if (!error) {
		return {
			values: { ...value, ...(image ? { image } : {}) },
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

		if (field === "name" && !errors.name) {
			errors.name = fieldError;
		} else if (field === "sku" && !errors.sku) {
			errors.sku = fieldError;
		} else if (field === "description" && !errors.description) {
			errors.description = fieldError;
		} else if (field === "category" && !errors.category) {
			errors.category = fieldError;
		} else if (field === "stock" && !errors.stock) {
			errors.stock = fieldError;
		} else if (field === "price" && !errors.price) {
			errors.price = fieldError;
		} else if (field === "discount" && !errors.discount) {
			errors.discount = fieldError;
		} else if (field === "image" && !errors.image) {
			errors.image = fieldError;
		} else if (field === "status" && !errors.status) {
			errors.status = fieldError;
		}
	}

	return { values: {}, errors };
};

const useUpdateProduct = (state: string) => {
	const [serverError, setServerError] = useState<string | null>(null);
	const navigate = useNavigate();
	const form = useForm<formValues>({
		resolver: resolver,
		mode: "onChange",
		reValidateMode: "onChange",
		defaultValues: {
			id: state,
		},
	});

	const handleSubmit = form.handleSubmit(async (values) => {
		setServerError(null);
		try {
			const { id, image, ...productData } = values;
			if (image instanceof File) {
				const formData = new FormData();
				formData.append("image", image);
				await productService.updateProductImage(id, formData);
			}
			await productService.updateProduct(id, productData);
			navigate(-1);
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
				const result = await productService.getProduct(state);
				form.setValues({
					id: state,
					name: result?.data.name,
					sku: result?.data.sku,
					description: result?.data.description,
					category: result?.data.category,
					stock: result?.data.stock,
					price: result?.data.price,
					discount: result?.data.discount,
					image: result?.data.image,
					status: result?.data.status,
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

export default useUpdateProduct;
