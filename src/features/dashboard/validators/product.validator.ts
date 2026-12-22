import Joi from "joi";

const filterSchema = Joi.object({
	search: Joi.string().trim().allow("").optional(),
	category: Joi.string()
		.trim()
		.valid(
			"food & drink",
			"household & kitchen",
			"fashion",
			"electronic",
			"gadgets & accessories",
			"beauty & selfcare",
			"health",
			"sports & outdoors",
			"toys & hobbies",
			"furniture & decor",
			"books & stationery",
			"babies & children",
			"automotive",
			"pet",
			"office supplies",
			"other",
		)
		.allow("")
		.optional(),
	status: Joi.string()
		.trim()
		.valid("active", "inactive", "archived", "draft")
		.allow("")
		.optional(),
	start_date: Joi.date().iso().allow("").optional(),
	end_date: Joi.date().iso().min(Joi.ref("start_date")).allow("").optional(),
	sort_by: Joi.string()
		.trim()
		.valid("createdAt", "price", "discount", "stock")
		.default("createdAt"),
	page: Joi.number().min(1).default(1),
	limit: Joi.number().min(10).max(50).default(10),
	sort: Joi.string().valid("asc", "desc").default("desc"),
});

const createSchema = Joi.object({
	name: Joi.string().trim().min(4).max(16).required(),
	sku: Joi.string().trim().min(8).max(16).optional(),
	description: Joi.string().trim().required(),
	category: Joi.string()
		.trim()
		.valid(
			"food & drink",
			"household & kitchen",
			"fashion",
			"electronic",
			"gadgets & accessories",
			"beauty & selfcare",
			"health",
			"sports & outdoors",
			"toys & hobbies",
			"furniture & decor",
			"books & stationery",
			"babies & children",
			"automotive",
			"pet",
			"office supplies",
			"other",
		)
		.required(),
	stock: Joi.number().min(1).required(),
	price: Joi.number().min(0).required(),
	discount: Joi.number().min(0).default(0).required(),
	status: Joi.string()
		.trim()
		.valid("active", "inactive", "archived", "draft")
		.required(),
});

const updateSchema = Joi.object({
	id: Joi.string().trim().required(),
	name: Joi.string().trim().min(4).max(16).optional(),
	sku: Joi.string().trim().min(8).max(16).optional(),
	description: Joi.string().trim().optional(),
	category: Joi.string()
		.trim()
		.valid(
			"food & drink",
			"household & kitchen",
			"fashion",
			"electronic",
			"gadgets & accessories",
			"beauty & selfcare",
			"health",
			"sports & outdoors",
			"toys & hobbies",
			"furniture & decor",
			"books & stationery",
			"babies & children",
			"automotive",
			"pet",
			"office supplies",
			"other",
		)
		.optional(),
	stock: Joi.number().min(1).optional(),
	price: Joi.number().min(0).optional(),
	discount: Joi.number().min(0).default(0).optional(),
	status: Joi.string()
		.trim()
		.valid("active", "inactive", "archived", "draft")
		.optional(),
});

export default {
	filterSchema,
	createSchema,
	updateSchema,
};
