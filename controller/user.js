
const User = require('../models/user');
const bcrypt = require('bcrypt');


const signUp = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            fullName,
            email,
            password: hashedPassword,
            isEmailVerified: false
        });

        res.status(201).json({
            message: 'Registration successful. Please verify your email.',
            user: {
                id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
                isEmailVerified: newUser.isEmailVerified
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'Email already registered'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Registration failed',
            error: error.message
        });
    }
};

module.exports = {
    registerUser
};
