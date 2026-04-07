import express from "express";
import Job from "../models/Job.js";
import User from "../models/User.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();


// GET ALL JOBS (PUBLIC)
router.get("/", async (req, res) => {
  try {
    const today = new Date();

    const jobs = await Job.find({
      $or: [
        { deadline: { $gte: today } },
        { deadline: null },
        { deadline: { $exists: false } },
      ],
    }).sort({ createdAt: -1 });

    res.status(200).json(jobs);
  } catch (err) {
    console.error("GET JOBS ERROR:", err);
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
});

/* =========================
   GET JOB BY ID (PUBLIC)
========================= */
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.status(200).json(job);
  } catch (err) {
    console.error("GET JOB ERROR:", err);
    res.status(500).json({ message: "Invalid job ID" });
  }
});



export default router;


/*import express from "express";
import Job from "../models/Job.js";

const router = express.Router();

// GET ALL JOBS
router.get("/", async (req, res) => {
  try {
    const today = new Date();

    const jobs = await Job.find({
      $or: [
        { deadline: { $gte: today } }, // future jobs
        { deadline: { $exists: false } }, // no deadline
      ],
    }).sort({ createdAt: -1 });

    res.status(200).json(jobs);
  } catch (err) {
    console.error("GET JOBS ERROR:", err);
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
});

// GET JOB BY ID
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.status(200).json(job);
  } catch (err) {
    console.error("GET JOB BY ID ERROR:", err);
    res.status(500).json({ message: "Invalid Job ID" });
  }
});

export default router;*/