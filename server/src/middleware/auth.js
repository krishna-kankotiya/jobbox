"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireJobOwnership = exports.requireRole = exports.protect = void 0;
const express_1 = require("express");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const Job_1 = __importDefault(require("../models/Job"));
const express_async_handler_1 = __importDefault(require("express-async-handler"));
exports.protect = (0, express_async_handler_1.default)(async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    if (!token) {
        res.status(401);
        throw new Error('Not authorized, no token');
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || 'secret');
        req.user = await User_1.default.findById(decoded.id).select('-passwordHash');
        next();
    }
    catch (error) {
        res.status(401);
        throw new Error('Not authorized, token failed');
    }
});
const requireRole = (role) => {
    return (req, res, next) => {
        if (req.user && req.user.role === role) {
            next();
        }
        else {
            res.status(403);
            throw new Error(`Forbidden: Requires ${role} role`);
        }
    };
};
exports.requireRole = requireRole;
exports.requireJobOwnership = (0, express_async_handler_1.default)(async (req, res, next) => {
    const job = await Job_1.default.findById(req.params.id);
    if (!job) {
        res.status(404);
        throw new Error('Job not found');
    }
    if (job.recruiterId.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Forbidden: You do not own this job');
    }
    next();
});
//# sourceMappingURL=auth.js.map