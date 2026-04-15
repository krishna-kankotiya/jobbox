"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.changeApplicationStatus = exports.getCandidateApplications = exports.applyToJob = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const Application_1 = __importDefault(require("../models/Application"));
const Job_1 = __importDefault(require("../models/Job"));
const zod_1 = __importDefault(require("zod"));
const applySchema = zod_1.default.object({
    coverLetter: zod_1.default.string().min(10),
});
exports.applyToJob = (0, express_async_handler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { coverLetter } = applySchema.parse(req.body);
    const jobId = req.params.id;
    const job = yield Job_1.default.findById(jobId);
    if (!job || job.closed) {
        res.status(404);
        throw new Error('Job not found or closed');
    }
    try {
        const application = yield Application_1.default.create({
            jobId,
            candidateId: req.user._id,
            coverLetter,
        });
        res.status(201).json(application);
    }
    catch (error) {
        if (error.code === 11000) {
            res.status(409);
            throw new Error('You have already applied to this job');
        }
        throw error;
    }
}));
exports.getCandidateApplications = (0, express_async_handler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const applications = yield Application_1.default.find({ candidateId: req.user._id }).populate('jobId');
    res.json(applications);
}));
exports.changeApplicationStatus = (0, express_async_handler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { status } = req.body;
    const appId = req.params.appId;
    const application = yield Application_1.default.findById(appId).populate('jobId');
    if (!application) {
        res.status(404);
        throw new Error('Application not found');
    }
    const job = yield Job_1.default.findById(application.jobId);
    if (!job || job.recruiterId.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Forbidden: You do not own this job');
    }
    if (['applied', 'shortlisted', 'rejected'].includes(status)) {
        application.status = status;
        const updated = yield application.save();
        // Stretch goal: Email-stub notification (console log) on status change
        console.log(`[EMAIL STUB] Candidate ${application.candidateId} application status changed to ${status}`);
        res.json(updated);
    }
    else {
        res.status(400);
        throw new Error('Invalid status');
    }
}));
