import Notification from "../models/Notification.js";

/* ===========================
   GET ALL NOTIFICATIONS
  =========================== */
export const getNotifications = async (req, res) => {
    try {
        const userId = req.user.id;
        
        // Fetch notifications for the logged-in user, sorted by newest first
        const notifications = await Notification.find({ userId }).sort({ createdAt: -1 });
        
        res.status(200).json(notifications);
    } catch (err) {
        console.error("GET NOTIFICATIONS ERROR:", err);
        res.status(500).json({ message: "Failed to fetch notifications" });
    }
};

/* ===========================
   MARK ALL AS READ
  =========================== */
export const markAllAsRead = async (req, res) => {
    try {
        const userId = req.user.id;
        
        // Update all unread notifications for this user
        await Notification.updateMany(
            { userId, isRead: false },
            { $set: { isRead: true } }
        );
        
        res.status(200).json({ message: "Notifications marked as read" });
    } catch (err) {
        console.error("MARK NOTIFICATIONS READ ERROR:", err);
        res.status(500).json({ message: "Failed to mark notifications as read" });
    }
};

/* ===========================
   MARK SINGLE NOTIFICATION AS READ
  =========================== */
export const markNotificationAsRead = async (req, res) => {
    try {
        const { id } = req.params;

        // Find the notification and mark precisely it as read
        const notification = await Notification.findById(id);

        if (!notification) {
            return res.status(404).json({ message: "Notification not found" });
        }

        notification.isRead = true;
        await notification.save();

        res.status(200).json({ message: "Notification marked as read", notification });
    } catch (err) {
        console.error("MARK SINGLE NOTIFICATION ERROR:", err);
        res.status(500).json({ message: "Failed to mark notification as read" });
    }
};

/* ===========================
   DELETE NOTIFICATION
  =========================== */
export const deleteNotification = async (req, res) => {
    try {
        const { id } = req.params;

        const notification = await Notification.findById(id);
        if (!notification) {
            return res.status(404).json({ message: "Notification not found" });
        }

        await Notification.findByIdAndDelete(id);

        res.status(200).json({ message: "Notification deleted" });
    } catch (err) {
        console.error("DELETE NOTIFICATION ERROR:", err);
        res.status(500).json({ message: "Failed to delete notification" });
    }
};
