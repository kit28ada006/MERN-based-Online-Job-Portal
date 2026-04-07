import mongoose from "mongoose";
import { updateStatusByBody } from "./controllers/applicationController.js";
import Application from "./models/Application.js";
import Job from "./models/Job.js";
import dotenv from "dotenv";

dotenv.config();

const testApi = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/jobportal");
        
        const app = await Application.findOne().populate("jobId");
        if (!app) {
            console.log("No applications found to test");
            process.exit(0);
        }

        console.log(`Testing with appId: ${app._id}, existing status: ${app.status}`);

        // Mock req and res
        const reqShortlist = {
            body: { applicationId: app._id, status: "Shortlisted" },
            user: { id: app.jobId.createdBy.toString() } // Mock recruiter
        };
        
        let resData;
        const res = {
            status: (code) => ({
                json: (data) => {
                    resData = { code, data };
                }
            })
        };

        // Test Shortlist logic
        await updateStatusByBody(reqShortlist, res);
        console.log("Result for Shortlisted:", resData);

        // Test Other status logic
        const reqReview = {
            body: { applicationId: app._id, status: "Under Review" },
            user: { id: app.jobId.createdBy.toString() }
        };
        await updateStatusByBody(reqReview, res);
        console.log("Result for Under Review:", resData);

        process.exit(0);
    } catch (err) {
        console.error("Test failed:", err);
        process.exit(1);
    }
};

testApi();
