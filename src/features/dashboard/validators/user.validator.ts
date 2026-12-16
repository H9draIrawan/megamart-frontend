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

const updateSchema = Joi.object({
	id: Joi.string().trim().required(),
	username: Joi.string().trim().min(4).max(16).optional(),
	email: Joi.string().trim().email().optional(),
	password: Joi.string().min(8).optional(),
	phone: Joi.string()
		.trim()
		.pattern(/^[0-9+\-\s()]+$/)
		.min(8)
		.max(15)
		.optional(),
	address: Joi.string().trim().optional(),
	city: Joi.string().trim().optional(),
	postal_code: Joi.string().trim().optional(),
	country_code: Joi.string().trim().optional(),
	role: Joi.string().trim().valid("admin", "customer").optional(),
});

export default {
	createSchema,
	updateSchema
};
