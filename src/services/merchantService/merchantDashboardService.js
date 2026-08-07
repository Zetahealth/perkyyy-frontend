// src/services/merchantDashboardService.js
import api from "../../utils/api";

/**
 * ==============================
 * MERCHANT DASHBOARD SERVICE
 * ==============================
 * Handles Merchant Dashboard related APIs
 */

const getMerchantId = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  return currentUser?.id;
};
const merchantDashboardService = {
  /* ==========================
     DASHBOARD OVERVIEW
  ========================== */
  getDashboard: async (userId) => {
    try {
      console.log("📥 Service received userId:", userId);

      if (!userId) throw new Error("User ID missing");

      const url = `/api/v1/merchant/dashboard?user_id=${userId}`;

      console.log("🚀 Final API URL:", url);

      const res = await api.get(url);

      console.log("✅ getDashboard success:", res);

      return res;
    } catch (error) {
      console.error("❌ getDashboard error:", error);
      throw error;
    }
  },

  /* ==========================
     MEMBERS
  ========================== */
  /* ==========================
     MEMBERS
  ========================== */
  getMembers: async (businessId) => {
    try {
      if (!businessId) throw new Error("Business ID missing");

      const url = `/api/v1/members?business_id=${businessId}`;
      console.log("🚀 getMembers URL:", url);

      const res = await api.get(url);
      console.log("✅ getMembers success:", res);
      return res;
    } catch (error) {
      console.error("❌ getMembers error:", error);
      throw error;
    }
  },

  /* ==========================
     LOYALTY CARDS
  ========================== */
  /* ==========================
    LOYALTY CARDS
 ========================== */
  getLoyaltyCards: async (businessId) => {
    try {
      if (!businessId) throw new Error("Business ID missing");

      const url = `/api/v1/loyalty_cards?business_id=${businessId}`;
      console.log("🚀 getLoyaltyCards URL:", url);

      const res = await api.get(url);
      console.log("✅ getLoyaltyCards success:", res);
      return res;
    } catch (error) {
      console.error("❌ getLoyaltyCards error:", error);
      throw error;
    }
  },
  /* ==========================
     REWARDS
  ========================== */
  getRewards: async (businessId) => {
    try {
      if (!businessId) throw new Error("Business ID missing");

      const url = `/api/v1/stamp_rewards?business_id=${businessId}`;
      console.log("🚀 getRewards URL:", url);

      const res = await api.get(url);
      console.log("✅ getRewards success:", res);
      return res;
    } catch (error) {
      console.error("❌ getRewards error:", error);
      throw error;
    }
  },
  /* ==========================
     REDEMPTIONS
  ========================== */
  getRedemptions: async () => {
    try {
      const res = await api.get("/api/v1/redemptions");
      console.log("✅ getRedemptions success:", res);
      return res;
    } catch (error) {
      console.error("❌ getRedemptions error:", error);
      throw error;
    }
  },

  /* ==========================
     NOTIFICATIONS
  ========================== */
  getNotifications: async () => {
    try {
      const res = await api.get("/api/v1/notifications");
      console.log("✅ getNotifications success:", res);
      return res;
    } catch (error) {
      console.error("❌ getNotifications error:", error);
      throw error;
    }
  },

  /* ==========================
     FEEDBACKS
  ========================== */
  getFeedbacks: async () => {
    try {
      const res = await api.get("/api/v1/feedbacks");
      console.log("✅ getFeedbacks success:", res);
      return res;
    } catch (error) {
      console.error("❌ getFeedbacks error:", error);
      throw error;
    }
  },

  /* ==========================
     ANALYTICS
  ========================== */
  getAnalytics: async () => {
    try {
      const res = await api.get("/api/v1/analytics");
      console.log("✅ getAnalytics success:", res);
      return res;
    } catch (error) {
      console.error("❌ getAnalytics error:", error);
      throw error;
    }
  },

  /* ==========================
     PROGRAM SETTINGS
  ========================== */
  getProgramSettings: async () => {
    try {
      const res = await api.get("/api/v1/program_settings");
      console.log("✅ getProgramSettings success:", res);
      return res;
    } catch (error) {
      console.error("❌ getProgramSettings error:", error);
      throw error;
    }
  },

  /* ==========================
     BRANDING
  ========================== */
  /// ===============================
  // BRANDING
  // ===============================


  // Get Branding
  getBranding: async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser"));
      const merchantId = currentUser?.id;

      const res = await api.get(
        `/api/v1/brandings?merchant_id=${merchantId}`
      );

      return res;
    } catch (error) {
      if (
        error.response?.status === 404 ||
        error.response?.data?.message === "Branding not found."
      ) {
        console.log("No branding found.");
        return null;
      }

      throw error;
    }
  },

  // Create Branding
  createBranding: async (formData) => {
    try {
      const merchantId = getMerchantId();

      formData.append("branding[merchant_id]", merchantId);

      const res = await api.post(
        `/api/v1/brandings?merchant_id=${merchantId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("✅ createBranding success:", res);

      return res;
    } catch (error) {
      console.error("❌ createBranding error:", error);
      throw error;
    }
  },

  // Update Branding
  updateBranding: async (formData) => {
    try {
      const merchantId = getMerchantId();

      const res = await api.put(
        `/api/v1/brandings?merchant_id=${merchantId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("✅ updateBranding success:", res);

      return res;
    } catch (error) {
      console.error("❌ updateBranding error:", error);
      throw error;
    }
  },

  // Delete Branding
  deleteBranding: async () => {
    try {
      const merchantId = getMerchantId();

      const res = await api.delete(
        `/api/v1/brandings?merchant_id=${merchantId}`
      );

      console.log("✅ deleteBranding success:", res);

      return res;
    } catch (error) {
      console.error("❌ deleteBranding error:", error);
      throw error;
    }
  },

  /* ==========================
     QR CODE
  ========================== */
  getQrCode: async () => {
    try {
      const res = await api.get("/api/v1/qr_code");
      console.log("✅ getQrCode success:", res);
      return res;
    } catch (error) {
      console.error("❌ getQrCode error:", error);
      throw error;
    }
  },
};

export default merchantDashboardService;
