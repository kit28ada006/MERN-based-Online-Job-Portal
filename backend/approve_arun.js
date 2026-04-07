import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

const approveUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/jobportal");
    console.log("✅ Attached to MongoDB");

    const email = "arun.new@gmail.com";
    const user = await User.findOne({ email });

    if (!user) {
      console.error("❌ User not found:", email);
      process.exit(1);
    }

    if (user.role !== "recruiter") {
      console.warn("⚠️ User is not a recruiter, role is:", user.role);
    }

    user.isApproved = true;
    await user.save();
    console.log("✅ Recruiter approved:", email);

    process.exit(0);
  } catch (err) {
    console.error("❌ ERROR:", err);
    process.exit(1);
  }
};

approveUser();
