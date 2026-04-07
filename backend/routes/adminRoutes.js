import express from "express";
import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

// Apply middleware to all routes in this file
router.use(requireAuth, requireRole("admin"));

/* =========================
   GET ALL USERS & RECRUITERS
========================= */
router.get("/users", async (req, res) => {
  try {
    // Return all users except passwords, sorting by newest first
    const users = await User.find({ role: { $ne: "admin" } })
      .select("-password")
      .sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (err) {
    console.error("GET USERS ERROR:", err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

/* =========================
   TOGGLE USER BLOCK STATUS
========================= */
router.put("/users/:id/block", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Prevent blocking admins
    if (user.role === "admin") {
      return res.status(403).json({ message: "Cannot block an admin account" });
    }

    user.isBlocked = !user.isBlocked;
    await user.save();

    res.status(200).json({
      message: `User successfully ${user.isBlocked ? "blocked" : "unblocked"}`,
      user: {
        _id: user._id,
        isBlocked: user.isBlocked,
      },
    });
  } catch (err) {
    console.error("TOGGLE BLOCK ERROR:", err);
    res.status(500).json({ message: "Failed to toggle block status" });
  }
});

/* =========================
   TOGGLE RECRUITER APPROVAL
========================= */
router.put("/users/:id/approve", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.role !== "recruiter") {
      return res.status(400).json({ message: "Only recruiters require approval" });
    }

    user.isApproved = !user.isApproved;
    await user.save();

    res.status(200).json({
      message: `Recruiter successfully ${user.isApproved ? "approved" : "unapproved"}`,
      user: {
        _id: user._id,
        isApproved: user.isApproved,
      },
    });
  } catch (err) {
    console.error("TOGGLE APPROVE ERROR:", err);
    res.status(500).json({ message: "Failed to toggle approval status" });
  }
});

/* =========================
   GET ALL JOBS 
========================= */
router.get("/jobs", async (req, res) => {
  try {
    // Admin sees all jobs regardless of deadline, sorted newest first
    const jobs = await Job.find({})
      .populate("createdBy", "name email isBlocked isApproved")
      .sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (err) {
    console.error("GET ADMIN JOBS ERROR:", err);
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
});

/* =========================
   DELETE ANY JOB
========================= */
router.delete("/jobs/:id", async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });

    // 1. Delete job
    await Job.findByIdAndDelete(jobId);

    // 2. Cascade delete applications (safely)
    try {
      await Application.deleteMany({ jobId: jobId });
    } catch (appErr) {
      console.error("CASCADE DELETE ERROR (Applications):", appErr);
      // We log but don't fail the whole job deletion if just applications fail
    }

    res.status(200).json({ message: "Job and its applications permanently deleted" });
  } catch (err) {
    console.error("ADMIN DELETE JOB ERROR:", err);
    res.status(500).json({ 
      message: "Failed to delete job", 
      error: err.message 
    });
  }
});

export default router;
