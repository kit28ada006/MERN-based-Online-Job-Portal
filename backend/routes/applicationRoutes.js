import express from "express";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import {
    getAllApplications,
    getApplicationById,
    updateApplicationStatus,
    deleteApplication,
    getApplicationStats,
    filterApplications,
    bulkUpdateStatus,
    getApplicationsByJob,
    updateStatusByBody,
} from "../controllers/applicationController.js";

const router = express.Router();

// Require auth for all routes
router.use(requireAuth);

const isRec = requireRole("recruiter");

// Get all applications for this recruiter
router.get("/", isRec, getAllApplications);

// Get application statistics for this recruiter
router.get("/stats", isRec, getApplicationStats);

// Filter applications
router.post("/filter", isRec, filterApplications);

// Bulk update application statuses
router.put("/bulk-update", isRec, bulkUpdateStatus);

// Get applications for a specific job
router.get("/job/:jobId", isRec, getApplicationsByJob);

// Update status by body (applicationId + status)
router.put("/update-status", isRec, updateStatusByBody);

// Get single application by ID (Accessed by both recruiters and candidates)
router.get("/:id", getApplicationById);

// Update application status
router.put("/:id/status", isRec, updateApplicationStatus);

// Delete application
router.delete("/:id", isRec, deleteApplication);

export default router;
