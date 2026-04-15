"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const jobController_1 = require("../controllers/jobController");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
router.get('/', jobController_1.getJobs); // Candidate browse jobs
router.post('/', auth_1.protect, (0, auth_1.requireRole)('recruiter'), jobController_1.createJob);
router.get('/me', auth_1.protect, (0, auth_1.requireRole)('recruiter'), jobController_1.getRecruiterJobs);
router.put('/:id', auth_1.protect, (0, auth_1.requireRole)('recruiter'), auth_1.requireJobOwnership, jobController_1.editJob);
router.get('/:id/applicants', auth_1.protect, (0, auth_1.requireRole)('recruiter'), auth_1.requireJobOwnership, jobController_1.getApplicantsForJob);
exports.default = router;
//# sourceMappingURL=jobRoutes.js.map