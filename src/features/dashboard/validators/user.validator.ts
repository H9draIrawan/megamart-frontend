import Joi from "joi";

const createSchema = Joi.object({
	username: Joi.string().trim().min(4).max(16).required(),
	email: Joi.string().trim().email().required(),
	password: Joi.string().min(8).required(),
	phone: Joi.string()
		.trim()
		.pattern(/^[0-9+\-\s()]+$/)
		.min(8)
		.max(15)
		.required(),
	address: Joi.string().trim().required(),
	city: Joi.string().trim().required(),
	postal_code: Joi.string().trim().required(),
	country_code: Joi.string().trim().required(),
	role: Joi.string().trim().valid("admin", "customer").required(),
});

export default {
	createSchema,
};
