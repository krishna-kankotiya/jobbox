"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const applicationController_1 = require("../controllers/applicationController");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
router.post('/jobs/:id/apply', auth_1.protect, (0, auth_1.requireRole)('candidate'), applicationController_1.applyToJob);
router.get('/me', auth_1.protect, (0, auth_1.requireRole)('candidate'), applicationController_1.getCandidateApplications);
router.put('/:appId/status', auth_1.protect, (0, auth_1.requireRole)('recruiter'), applicationController_1.changeApplicationStatus);
exports.default = router;
//# sourceMappingURL=applicationRoutes.js.map