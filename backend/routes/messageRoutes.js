import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import { getMessages, sendMessage } from "../controllers/messageController.js";

const router = express.Router();

// All message routes require auth
router.use(requireAuth);

router.get("/:applicationId", getMessages);
router.post("/", sendMessage);

export default router;
