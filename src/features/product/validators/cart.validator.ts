import Joi from "joi";

const cartSchema = Joi.object({
	fk_product_id: Joi.string().trim().required(),
	quantity: Joi.number().default(1),
});

export default {
	cartSchema,
};
