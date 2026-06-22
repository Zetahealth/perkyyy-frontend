import api from "../../utils/api";

const NotificationService = {

    // ===============================
    // GET USER NOTIFICATIONS
    // ===============================
    getUserNotifications: async (userId) => {
        try {

            console.log("📡 Fetching notifications for user:", userId);

            const response = await api.get(`/app_notifications/all_notifications?user_id=${userId}`);

            console.log("✅ Notifications fetched:", response);

            return response;

        } catch (error) {

            console.error("❌ Failed to fetch notifications:", error);

            throw error;
        }
    },


    // ===============================
    // GET SINGLE NOTIFICATION
    // ===============================
    getNotificationById: async (id) => {
        try {

            console.log("📡 Fetching notification by ID:", id);

            const response = await api.get(`/app_notifications/${id}`);

            console.log("✅ Notification fetched:", response);

            return response;

        } catch (error) {

            console.error("❌ Failed to fetch notification:", error);

            throw error;
        }
    },


    // ===============================
    // MARK NOTIFICATION AS READ
    // ===============================
    markRead: async (id) => {
        try {

            console.log("📡 Marking notification as read:", id);

            const response = await api.patch(`/app_notifications/${id}/mark_read`);

            console.log("✅ Notification marked as read:", response);

            return response;

        } catch (error) {

            console.error("❌ Failed to mark notification as read:", error);

            throw error;
        }
    },


    // ===============================
    // MARK NOTIFICATION AS UNREAD
    // ===============================
    markUnread: async (id) => {
        try {

            console.log("📡 Marking notification as unread:", id);

            const response = await api.patch(`/app_notifications/${id}/mark_unread`);

            console.log("✅ Notification marked as unread:", response);

            return response;

        } catch (error) {

            console.error("❌ Failed to mark notification as unread:", error);

            throw error;
        }
    },


    // ===============================
    // DELETE NOTIFICATION
    // ===============================
    deleteNotification: async (id) => {
        try {

            console.log("📡 Deleting notification:", id);

            const response = await api.delete(`/app_notifications/${id}`);

            console.log("✅ Notification deleted successfully:", response);

            return response;

        } catch (error) {

            console.error("❌ Failed to delete notification:", error);

            throw error;
        }
    }

};

export default NotificationService;