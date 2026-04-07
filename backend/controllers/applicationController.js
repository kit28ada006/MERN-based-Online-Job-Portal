import Application from "../models/Application.js";
import User from "../models/User.js";
import Job from "../models/Job.js";

/* ===========================
   GET ALL APPLICATIONS
 =========================== */
export const getAllApplications = async (req, res) => {
    try {
        // Filter by jobs created by this recruiter
        const recruiterJobs = await Job.find({ createdBy: req.user.id }).select("_id");
        const recruiterJobIds = recruiterJobs.map(job => job._id);

        const applications = await Application.find({ jobId: { $in: recruiterJobIds } })
            .populate("userId", "name email username")
            .populate("jobId", "title company location createdBy")
            .sort({ appliedAt: -1 });

        res.status(200).json(applications);
    } catch (err) {
        console.error("GET ALL APPLICATIONS ERROR:", err);
        res.status(500).json({ message: "Failed to fetch applications" });
    }
};

/* ===========================
   GET APPLICATION BY ID
 =========================== */
export const getApplicationById = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id)
            .populate("userId", "name email username location experience education skills languages")
            .populate("jobId");

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        // Check if the current user is either the Recruiter (who created the job) OR the Candidate (who applied)
        const isRecruiter = application.jobId.createdBy.toString() === req.user.id;
        const isCandidate = application.userId._id.toString() === req.user.id;

        if (!isRecruiter && !isCandidate) {
            return res.status(403).json({ message: "You are not authorized to view this application" });
        }

        res.status(200).json(application);
    } catch (err) {
        console.error("GET APPLICATION ERROR:", err);
        res.status(500).json({ message: "Failed to fetch application" });
    }
};

/* ===========================
   UPDATE APPLICATION STATUS
 =========================== */
export const updateApplicationStatus = async (req, res) => {
    try {
        const { status, notes } = req.body;

        if (!["Applied", "Under Review", "Shortlisted", "Rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        let application = await Application.findById(req.params.id).populate("jobId");

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        // Check ownership
        if (application.jobId.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ message: "You are not authorized to update this application" });
        }

        application = await Application.findByIdAndUpdate(
            req.params.id,
            { status, notes: notes || "" },
            { new: true }
        )
            .populate("userId", "name email username")
            .populate("jobId", "title company");

        let responseMessage = "Application status updated successfully";
        if (status === "Shortlisted") {
            responseMessage = "You are shortlisted! Chat is now enabled.";
        }

        res.status(200).json({
            message: responseMessage,
            application,
        });
    } catch (err) {
        console.error("UPDATE APPLICATION STATUS ERROR:", err);
        res.status(500).json({ message: "Failed to update application status" });
    }
};

/* ===========================
   DELETE APPLICATION
 =========================== */
export const deleteApplication = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id).populate("jobId");

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        // Check ownership
        if (application.jobId.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ message: "You are not authorized to delete this application" });
        }

        await Application.findByIdAndDelete(req.params.id);

        // Remove from user's appliedJobs array
        await User.findByIdAndUpdate(application.userId, {
            $pull: { appliedJobs: application.jobId },
        });

        res.status(200).json({ message: "Application deleted successfully" });
    } catch (err) {
        console.error("DELETE APPLICATION ERROR:", err);
        res.status(500).json({ message: "Failed to delete application" });
    }
};

/* ===========================
   GET APPLICATION STATISTICS
 =========================== */
export const getApplicationStats = async (req, res) => {
    try {
        // Filter by jobs created by this recruiter
        const recruiterJobs = await Job.find({ createdBy: req.user.id }).select("_id");
        const recruiterJobIds = recruiterJobs.map(job => job._id);

        const totalApplications = await Application.countDocuments({ jobId: { $in: recruiterJobIds } });
        const appliedCount = await Application.countDocuments({ jobId: { $in: recruiterJobIds }, status: "Applied" });
        const underReviewCount = await Application.countDocuments({ jobId: { $in: recruiterJobIds }, status: "Under Review" });
        const shortlistedCount = await Application.countDocuments({ jobId: { $in: recruiterJobIds }, status: "Shortlisted" });
        const rejectedCount = await Application.countDocuments({ jobId: { $in: recruiterJobIds }, status: "Rejected" });

        // Get recent applications (last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        const recentApplications = await Application.countDocuments({
            jobId: { $in: recruiterJobIds },
            appliedAt: { $gte: sevenDaysAgo },
        });

        res.status(200).json({
            totalApplications,
            appliedCount,
            underReviewCount,
            shortlistedCount,
            rejectedCount,
            recentApplications,
        });
    } catch (err) {
        console.error("GET APPLICATION STATS ERROR:", err);
        res.status(500).json({ message: "Failed to fetch application statistics" });
    }
};

/* ===========================
   FILTER APPLICATIONS
 =========================== */
export const filterApplications = async (req, res) => {
    try {
        const { jobId, userId, status, startDate, endDate, searchTerm, jobType } = req.body;

        let filter = {};

        // Always restrict to current recruiter's jobs
        const recruiterJobs = await Job.find({ createdBy: req.user.id }).select("_id");
        const recruiterJobIds = recruiterJobs.map(job => job._id);

        filter.jobId = { $in: recruiterJobIds };
        if (jobId) {
            // Verify the specific jobId belongs to the recruiter
            if (!recruiterJobIds.some(id => id.toString() === jobId)) {
                return res.status(403).json({ message: "You are not authorized to filter applications for this job" });
            }
            filter.jobId = jobId;
        }

        if (userId) filter.userId = userId;
        if (status && status.length > 0) {
            filter.status = { $in: status };
        }
        if (startDate || endDate) {
            filter.appliedAt = {};
            if (startDate) filter.appliedAt.$gte = new Date(startDate);
            if (endDate) filter.appliedAt.$lte = new Date(endDate);
        }

        let applications = await Application.find(filter)
            .populate("userId", "name email username")
            .populate("jobId", "title company location jobType category createdBy")
            .sort({ appliedAt: -1 });

        // Filter by jobType if provided
        if (jobType && jobType.trim() !== "") {
            const targetType = jobType.toLowerCase();
            applications = applications.filter(app =>
                app.jobId?.jobType?.toLowerCase() === targetType ||
                app.jobId?.category?.toLowerCase() === targetType
            );
        }

        // Search by user name or email if searchTerm provided
        if (searchTerm && searchTerm.trim() !== "") {
            const term = searchTerm.toLowerCase();
            applications = applications.filter(
                (app) =>
                    app.userId?.name?.toLowerCase().includes(term) ||
                    app.userId?.email?.toLowerCase().includes(term) ||
                    app.userId?.username?.toLowerCase().includes(term) ||
                    app.jobId?.title?.toLowerCase().includes(term) ||
                    app.jobId?.company?.toLowerCase().includes(term)
            );
        }

        res.status(200).json(applications);
    } catch (err) {
        console.error("FILTER APPLICATIONS ERROR:", err);
        res.status(500).json({ message: "Failed to filter applications" });
    }
};

/* ===========================
   BULK UPDATE STATUS
 =========================== */
export const bulkUpdateStatus = async (req, res) => {
    try {
        const { applicationIds, status } = req.body;

        if (!applicationIds || applicationIds.length === 0) {
            return res.status(400).json({ message: "No applications selected" });
        }

        if (!["Applied", "Under Review", "Shortlisted", "Rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        // Verify ownership for all applications
        const applications = await Application.find({ _id: { $in: applicationIds } }).populate("jobId");
        const allOwned = applications.every(app => app.jobId.createdBy.toString() === req.user.id);

        if (!allOwned) {
            return res.status(403).json({ message: "You are not authorized to update one or more of these applications" });
        }

        await Application.updateMany(
            { _id: { $in: applicationIds } },
            { status }
        );

        res.status(200).json({
            message: `${applicationIds.length} application(s) updated successfully`,
        });
    } catch (err) {
        console.error("BULK UPDATE STATUS ERROR:", err);
        res.status(500).json({ message: "Failed to bulk update applications" });
    }
};

/* ===========================
   GET APPLICATIONS BY JOB
 =========================== */
export const getApplicationsByJob = async (req, res) => {
    try {
        const { jobId } = req.params;

        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        if (job.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ message: "You are not authorized to view applications for this job" });
        }

        const applications = await Application.find({ jobId })
            .populate("userId", "name email username location experience")
            .sort({ appliedAt: -1 });

        const stats = {
            total: applications.length,
            applied: applications.filter((app) => app.status === "Applied").length,
            underReview: applications.filter((app) => app.status === "Under Review").length,
            shortlisted: applications.filter((app) => app.status === "Shortlisted").length,
            rejected: applications.filter((app) => app.status === "Rejected").length,
        };

        res.status(200).json({ applications, stats });
    } catch (err) {
        console.error("GET APPLICATIONS BY JOB ERROR:", err);
        res.status(500).json({ message: "Failed to fetch applications for job" });
    }
};

/* ===========================
   UPDATE STATUS BY BODY
  =========================== */
export const updateStatusByBody = async (req, res) => {
    try {
        const { applicationId, status } = req.body;

        if (!applicationId || !status) {
            return res.status(400).json({ message: "applicationId and status are required" });
        }

        if (!["Applied", "Under Review", "Shortlisted", "Rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        let application = await Application.findById(applicationId).populate("jobId");

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        // Check ownership
        if (application.jobId.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ message: "You are not authorized to update this application" });
        }

        application.status = status;
        await application.save();

        let response = {
            message: "Application status updated successfully",
            application,
        };

        if (status === "Shortlisted") {
            response.message = "Chat unlocked for this candidate";
        }

        res.status(200).json(response);
    } catch (err) {
        console.error("UPDATE STATUS BY BODY ERROR:", err);
        res.status(500).json({ message: "Failed to update status" });
    }
};
