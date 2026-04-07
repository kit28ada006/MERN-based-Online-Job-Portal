import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

/* =========================
   REGISTER USER (JOB SEEKER)
========================= */
router.post("/register/user", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Reject manual 'admin' role injections natively
    if (req.body.role === "admin") {
      return res.status(403).json({ message: "Cannot register as admin through frontend" });
    }

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const username = email.split("@")[0] + Math.floor(1000 + Math.random() * 9000);
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      username,
      email,
      password: hashedPassword,
      role: "user",
    });

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({
      message: "Job Seeker Registration successful",
      user: userResponse,
    });
  } catch (err) {
    console.error("USER REGISTER ERROR:", err);
    res.status(500).json({ message: err.message || "Registration failed. Please try again." });
  }
});

/* =========================
   REGISTER RECRUITER (EMPLOYER)
========================= */
router.post("/register/recruiter", async (req, res) => {
  try {
    const { name, email, password, companyName } = req.body;

    if (req.body.role === "admin") {
      return res.status(403).json({ message: "Cannot register as admin through frontend" });
    }

    if (!name || !email || !password || !companyName) {
      return res.status(400).json({ message: "Name, email, password, and company name are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const username = email.split("@")[0] + Math.floor(1000 + Math.random() * 9000);
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      username,
      email,
      password: hashedPassword,
      role: "recruiter",
      companyName: companyName,
    });

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({
      message: "Employer Registration successful",
      user: userResponse,
    });
  } catch (err) {
    console.error("RECRUITER REGISTER ERROR:", err);
    res.status(500).json({ message: err.message || "Registration failed. Please try again." });
  }
});

/* =========================
   LOGIN
========================= */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    // Check if blocked
    if (user.isBlocked) {
      return res.status(403).json({
        message: "Your account has been blocked by an administrator. Please contact support.",
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    // Create JWT
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1d" }
    );

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      message: "Login successful",
      token,
      user: userResponse,
    });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({
      message: "Login failed",
    });
  }
});

/* =========================
   GET LOGGED-IN USER
========================= */
router.get("/me", requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);
  } catch (err) {
    console.error("FETCH ME ERROR:", err);
    res.status(500).json({
      message: "Failed to fetch user",
    });
  }
});

/* =========================
   CHANGE PASSWORD
========================= */
router.put("/change-password", requireAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Current and new passwords are required" });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect current password" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    res.status(200).json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("CHANGE PASSWORD ERROR:", err);
    res.status(500).json({ message: "Failed to update password" });
  }
});

export default router;
