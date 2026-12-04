
const Joi = require('joi');

const updateProfileSchema = Joi.object({
    fullName: Joi.string()
        .min(3)
        .max(50)
        .trim(),

    email: Joi.string()
        .email()
        .lowercase()
        .trim()
}).min(1);

module.exports = {
    updateProfileSchema
};
