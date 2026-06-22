import api from "../utils/api";

const notificationService = {
  // 📜 Get Notification History
getHistory: async (businessId) => {
  try {
    return await api.get(
      `/api/v1/notifications/history?business_id=${businessId}`
    );
  } catch (error) {
    throw new Error(
      error?.response?.data?.message ||
      "Failed to load notification history"
    );
  }
},

  // 📤 Create / Send Notification
  createNotification: async (payload) => {
    try {
      return await api.post(
        "/api/v1/notifications/create",
        payload
      );
    } catch (error) {
      throw new Error(
        error?.response?.data?.message ||
          "Failed to create notification"
      );
    }
  },
  /**
 * 🔔 Get All Notifications (Business-based)
 */
getAllNotifications: async (businessId) => {
  try {
    if (!businessId) throw new Error("Business ID missing");

    const res = await api.get(
      `/api/v1/notifications/all_notifications?business_id=${businessId}`
    );

    return res;
  } catch (error) {
    throw new Error(
      error?.response?.data?.message ||
      "Failed to load notifications"
    );
  }
},
};
export default notificationService;