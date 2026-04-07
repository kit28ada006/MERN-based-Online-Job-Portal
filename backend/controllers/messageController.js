import Message from "../models/Message.js";
import Application from "../models/Application.js";
import Notification from "../models/Notification.js";

/* ===========================
   GET MESSAGES
  =========================== */
export const getMessages = async (req, res) => {
    try {
        const { applicationId } = req.params;

        const messages = await Message.find({ applicationId }).sort({ createdAt: 1 });

        res.status(200).json(messages);
    } catch (err) {
        console.error("GET MESSAGES ERROR:", err);
        res.status(500).json({ message: "Failed to fetch messages" });
    }
};

/* ===========================
   SEND MESSAGE
  =========================== */
export const sendMessage = async (req, res) => {
    try {
        const { applicationId, text } = req.body;

        if (!applicationId || !text) {
            return res.status(400).json({ message: "applicationId and text are required" });
        }

        // Fetch application to check status, populating jobId to get the recruiter
        const application = await Application.findById(applicationId).populate("jobId");

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        // ---------- STATUS VALIDATION ----------
        if (application.status !== "Shortlisted") {
            return res.status(403).json({ message: "Chat is locked until shortlisted" });
        }

        const newMessage = new Message({
            applicationId,
            senderId: req.user.id,
            text,
        });

        await newMessage.save();

        // ---------- CREATE NOTIFICATION ----------
        // Determine receiver and notification text dynamically based on the sender
        const isRecruiterSender = req.user.id !== application.userId.toString();
        const receiverId = isRecruiterSender 
            ? application.userId 
            : application.jobId.createdBy;

        const dynamicMessage = isRecruiterSender 
            ? "New message from recruiter" 
            : "New message from candidate";

        const newNotification = new Notification({
            userId: receiverId,
            applicationId,
            message: dynamicMessage,
        });
        
        await newNotification.save();

        res.status(201).json(newMessage);
    } catch (err) {
        console.error("SEND MESSAGE ERROR:", err);
        res.status(500).json({ message: "Failed to send message" });
    }
};
