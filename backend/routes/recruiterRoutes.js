import express from "express";
import Job from "../models/Job.js";
import User from "../models/User.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

// Enforce authentication & recruiter role strictly for the entire router
router.use(requireAuth, requireRole("recruiter"));

/* =========================
   GET MY JOBS (RECRUITER)
========================= */
router.get("/jobs", async (req, res) => {
  try {
    // Only return jobs authored by this specific recruiter
    const jobs = await Job.find({ createdBy: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (err) {
    console.error("GET RECRUITER JOBS ERROR:", err);
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
});

/* =========================
   CREATE JOB 
========================= */
router.post("/jobs", async (req, res) => {
  try {
    const recruiter = await User.findById(req.user.id);
    if (!recruiter || !recruiter.isApproved) {
      return res.status(403).json({ message: "Your recruiter account is pending admin approval." });
    }

    const jobData = { ...req.body, createdBy: req.user.id };
    const job = await Job.create(jobData);

    res.status(201).json({
      message: "Job created successfully",
      job,
    });
  } catch (err) {
    console.error("CREATE JOB ERROR:", err);
    res.status(500).json({ message: "Failed to create job" });
  }
});

/* =========================
   UPDATE JOB 
========================= */
router.put("/jobs/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "You are not authorized to update this job" });
    }

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: "Job updated successfully",
      job: updatedJob,
    });
  } catch (err) {
    console.error("UPDATE JOB ERROR:", err);
    res.status(500).json({ message: "Failed to update job" });
  }
});

/* =========================
   DELETE JOB
========================= */
router.delete("/jobs/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "You are not authorized to delete this job" });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Job deleted successfully" });
  } catch (err) {
    console.error("DELETE JOB ERROR:", err);
    res.status(500).json({ message: "Failed to delete job" });
  }
});

export default router;
