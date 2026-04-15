"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const zod_1 = __importDefault(require("zod"));
const generateToken = (id, role) => {
    return jsonwebtoken_1.default.sign({ id, role }, process.env.JWT_SECRET || 'secret', {
        expiresIn: '30d',
    });
};
const registerSchema = zod_1.default.object({
    name: zod_1.default.string().min(2),
    email: zod_1.default.string().email(),
    password: zod_1.default.string().min(6),
    role: zod_1.default.enum(['recruiter', 'candidate']),
});
exports.registerUser = (0, express_async_handler_1.default)(async (req, res) => {
    const { name, email, password, role } = registerSchema.parse(req.body);
    const userExists = await User_1.default.findOne({ email });
    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }
    const salt = await bcrypt_1.default.genSalt(10);
    const passwordHash = await bcrypt_1.default.hash(password, salt);
    const user = await User_1.default.create({
        name,
        email,
        passwordHash,
        role,
    });
    if (user) {
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id.toString(), user.role),
        });
    }
    else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});
const loginSchema = zod_1.default.object({
    email: zod_1.default.string().email(),
    password: zod_1.default.string(),
});
exports.loginUser = (0, express_async_handler_1.default)(async (req, res) => {
    const { email, password } = loginSchema.parse(req.body);
    const user = await User_1.default.findOne({ email });
    if (user && (await bcrypt_1.default.compare(password, user.passwordHash))) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id.toString(), user.role),
        });
    }
    else {
        res.status(401);
        throw new Error('Invalid email or password');
    }
});
//# sourceMappingURL=authController.js.map