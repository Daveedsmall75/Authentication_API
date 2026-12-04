
const Joi = require('joi');


const passwordRules = Joi.string()
    .min(8)
    .pattern(/[A-Z]/)
    .pattern(/[a-z]/)
    .pattern(/[0-9]/)
    .required()
    .messages({
        'string.min': 'Password must be at least 8 characters long',
        'string.pattern.base': 'Password must contain uppercase, lowercase and a number',
        'any.required': 'Password is required'
    });


const registerSchema = Joi.object({
    fullName: Joi.string()
        .min(3)
        .max(50)
        .required(),

    email: Joi.string()
        .email()
        .lowercase()
        .trim()
        .required(),

    password: passwordRules,

    confirmPassword: Joi.string()
        .valid(Joi.ref('password'))
        .required()
        .messages({
            'any.only': 'Passwords do not match'
        })
});


const loginSchema = Joi.object({
    email: Joi.string()
        .email()
        .lowercase()
        .trim()
        .required(),

    password: Joi.string()
        .required()
});


const sendOTPSchema = Joi.object({
    email: Joi.string()
        .email()
        .lowercase()
        .trim()
        .required()
});


const verifyOTPSchema = Joi.object({
    email: Joi.string()
        .email()
        .lowercase()
        .trim()
        .required(),

    otp: Joi.string()
        .length(6)
        .pattern(/^[0-9]+$/)
        .required()
        .messages({
            'string.length': 'OTP must contain exactly 6 digits',
            'string.pattern.base': 'OTP must contain only numbers'
        })
});


const forgotPasswordSchema = Joi.object({
    email: Joi.string()
        .email()
        .lowercase()
        .trim()
        .required()
});


const resetPasswordSchema = Joi.object({
    email: Joi.string()
        .email()
        .lowercase()
        .trim()
        .required(),

    otp: Joi.string()
        .length(6)
        .pattern(/^[0-9]+$/)
        .required(),

    newPassword: passwordRules,

    confirmPassword: Joi.string()
        .valid(Joi.ref('newPassword'))
        .required()
        .messages({
            'any.only': 'Passwords do not match'
        })
});


const changePasswordSchema = Joi.object({
    currentPassword: Joi.string()
        .required(),

    newPassword: passwordRules
        .invalid(Joi.ref('currentPassword'))
        .messages({
            'any.invalid': 'New password must be different from current password'
        }),

    confirmPassword: Joi.string()
        .valid(Joi.ref('newPassword'))
        .required()
        .messages({
            'any.only': 'Passwords do not match'
        })
});

module.exports = {
    registerSchema,
    loginSchema,
    sendOTPSchema,
    verifyOTPSchema,
    forgotPasswordSchema,
    resetPasswordSchema,
    changePasswordSchema
};
