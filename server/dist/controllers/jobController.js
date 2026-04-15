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
exports.getApplicantsForJob = exports.getRecruiterJobs = exports.getJobs = exports.editJob = exports.createJob = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const Job_1 = __importDefault(require("../models/Job"));
const Application_1 = __importDefault(require("../models/Application"));
const zod_1 = __importDefault(require("zod"));
const jobSchema = zod_1.default.object({
    title: zod_1.default.string().min(2),
    location: zod_1.default.string().min(2),
    salaryRange: zod_1.default.string().min(2),
    description: zod_1.default.string().min(10),
});
exports.createJob = (0, express_async_handler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { title, location, salaryRange, description } = jobSchema.parse(req.body);
    const job = yield Job_1.default.create({
        recruiterId: req.user._id,
        title,
        location,
        salaryRange,
        description,
    });
    res.status(201).json(job);
}));
exports.editJob = (0, express_async_handler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { title, location, salaryRange, description, closed } = req.body;
    const job = yield Job_1.default.findById(req.params.id);
    // Authorization is handled by requireJobOwnership middleware
    if (job) {
        job.title = title || job.title;
        job.location = location || job.location;
        job.salaryRange = salaryRange || job.salaryRange;
        job.description = description || job.description;
        if (closed !== undefined)
            job.closed = closed;
        const updatedJob = yield job.save();
        res.json(updatedJob);
    }
    else {
        res.status(404);
        throw new Error('Job not found');
    }
}));
exports.getJobs = (0, express_async_handler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { search, location } = req.query;
    const query = { closed: false };
    if (search && typeof search === 'string') {
        query.$text = { $search: search };
    }
    if (location && typeof location === 'string') {
        query.location = { $regex: location, $options: 'i' };
    }
    const jobs = yield Job_1.default.find(query).sort({ createdAt: -1 });
    res.json(jobs);
}));
exports.getRecruiterJobs = (0, express_async_handler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const jobs = yield Job_1.default.find({ recruiterId: req.user._id }).sort({ createdAt: -1 });
    res.json(jobs);
}));
exports.getApplicantsForJob = (0, express_async_handler_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // Authorization is handled by requireJobOwnership middleware
    const applicants = yield Application_1.default.find({ jobId: req.params.id }).populate('candidateId', 'name email');
    res.json(applicants);
}));
