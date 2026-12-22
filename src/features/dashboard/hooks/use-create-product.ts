import { useState } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { productService } from "../services/productService";
import productValidator from "../validators/product.validator";

type formValues = {
	name: string;
	sku: string;
	description: string;
	category: string;
	stock: number;
	price: number;
	discount: number;
	image?: File;
	status: string;
};

const resolver: Resolver<formValues> = (values) => {
	const { image, ...productValues } = values;
	const { error, value } = productValidator.createSchema.validate(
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

const useCreateProduct = () => {
	const [serverError, setServerError] = useState<string | null>(null);
	const navigate = useNavigate();
	const form = useForm<formValues>({
		resolver: resolver,
		mode: "onChange",
		reValidateMode: "onChange",
		defaultValues: {
			name: undefined,
			sku: undefined,
			description: undefined,
			category: undefined,
			stock: 1,
			price: 0,
			discount: 0,
			image: undefined,
			status: "draft",
		},
	});

	const handleSubmit = form.handleSubmit(async (values) => {
		setServerError(null);
		try {
			const { image, ...productData } = values;
			if (image) {
				const formData = new FormData();
				Object.entries(productData).forEach(([key, value]) =>
					formData.append(key, String(value)),
				);
				formData.append("image", image);
				await productService.createProduct(formData);
			} else {
				await productService.createProduct(productData);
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

export default useCreateProduct;
