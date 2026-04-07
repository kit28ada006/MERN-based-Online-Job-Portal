import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/User.js";

// Load env vars
dotenv.config();

const createAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/jobportal");
    console.log("✅ MongoDB Connected");

    const adminEmail = "admin@gmail.com";
    
    // Hash password securely
    const hashedPassword = await bcrypt.hash("admin123", 10);

    // Create or Update Admin
    const adminUser = await User.findOneAndUpdate(
      { email: adminEmail },
      {
        name: "System Admin",
        username: "superadmin_01",
        email: adminEmail,
        password: hashedPassword,
        role: "admin",
      },
      { upsert: true, new: true }
    );

    console.log(`🎉 Success! Admin created:`);
    console.log(`   Email: ${adminUser.email}`);
    console.log(`   Role:  ${adminUser.role}`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating admin:", error);
    process.exit(1);
  }
};

createAdmin();
