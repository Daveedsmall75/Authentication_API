
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    fullName: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        minlength: 8,
        select: false
    },

    isEmailVerified: {
        type: Boolean,
        default: false
    },

    emailVerificationOTP: {
        type: String,
        default: null
    },

    emailVerificationOTPExpires: {
        type: Date,
        default: null
    },

    passwordResetOTP: {
        type: String,
        default: null
    },

    passwordResetOTPExpires: {
        type: Date,
        default: null
    },

    profilePicture: {
        url: {
            type: String,
            default: null
        },
        publicId: {
            type: String,
            default: null
        }
    },

    passwordChangedAt: {
        type: Date,
        default: null
    }

}, { timestamps: true });

const User = mongoose.model('User', userSchema);

module.exports = User;
