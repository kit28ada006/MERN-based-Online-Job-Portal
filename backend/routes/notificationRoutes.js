import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import { getNotifications, markAllAsRead, markNotificationAsRead, deleteNotification } from "../controllers/notificationController.js";

const router = express.Router();

// Require auth for all notification routes
router.use(requireAuth);

router.get("/", getNotifications);
router.put("/read", markAllAsRead);
router.put("/:id/read", markNotificationAsRead);
router.delete("/:id", deleteNotification);

export default router;
