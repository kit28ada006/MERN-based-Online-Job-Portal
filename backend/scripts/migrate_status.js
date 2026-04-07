import mongoose from "mongoose";
import Application from "../models/Application.js";
import dotenv from "dotenv";

dotenv.config();

const migrateStatus = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/jobportal");
        console.log("Connected to MongoDB for status migration");

        // 1. Update "Pending" to "Applied"
        const pendingResult = await Application.updateMany(
            { status: "Pending" },
            { $set: { status: "Applied" } }
        );
        console.log(`Migrated ${pendingResult.modifiedCount} "Pending" applications to "Applied"`);

        // 2. Update "Hired" to "Shortlisted" (since Hired is removed)
        const hiredResult = await Application.updateMany(
            { status: "Hired" },
            { $set: { status: "Shortlisted" } }
        );
        console.log(`Migrated ${hiredResult.modifiedCount} "Hired" applications to "Shortlisted"`);

        console.log("Migration completed successfully!");
        process.exit(0);
    } catch (err) {
        console.error("Migration failed:", err);
        process.exit(1);
    }
};

migrateStatus();
