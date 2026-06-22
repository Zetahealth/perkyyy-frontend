import api from "../../utils/api";

/**
 * ============================
 * CASHIER PROFILE SERVICE
 * ============================
 * Handles Cashier Profile, Stats, Activities & Dashboard APIs
 */

const cashierProfileService = {
  /* ============================
     CASHIER PROFILE
  ============================ */
  getCashierProfile: async (user_id) => {
    try {
      console.log("📡 Fetching cashier profile for user_id:", user_id);

      // 👇 api.get already returns DATA
      const data = await api.get("/api/v1/cashier/profile", {
        params: { user_id },
      });

      console.log("✅ Cashier profile success:", data);

      return data; // ✅ THIS FIXES EVERYTHING
    } catch (error) {
      console.error("❌ Error fetching cashier profile:", error);
      throw error;
    }
  },

  /* ============================
     CASHIER PROFILE (NEW API)
     GET /api/v1/profile
  ============================ */
  getCashierProfileNew: async (user_id) => {
    try {
      console.log("📡 Fetching NEW cashier profile:", user_id);

      const data = await api.get("/api/v1/profile", {
        params: { user_id },
      });

      console.log("✅ New Cashier profile success:", data);
      return data;

    } catch (error) {
      console.error("❌ Error fetching NEW cashier profile:", error);
      throw error;
    }
  },

  /* ============================
     CASHIER METRICS
     GET /api/v1/metrics
  ============================ */
  getCashierMetrics: async (cashier_id) => {
    try {
      console.log("📡 Fetching cashier metrics:", cashier_id);

      const data = await api.get("/api/v1/metrics", {
        params: { cashier_id },
      });

      console.log("✅ Cashier metrics:", data);
      return data;

    } catch (error) {
      console.error("❌ Metrics error:", error);
      throw error;
    }
  },

  /* ============================
     CASHIER DETAILS (BRANCH)
     GET /api/v1/cashier_transactions/cashier_details
  ============================ */
  getCashierDetails: async (cashier_id) => {
    try {
      console.log("📡 Fetching cashier details:", cashier_id);

      const data = await api.get(
        "/api/v1/cashier_transactions/cashier_details",
        { params: { cashier_id } }
      );

      console.log("✅ Cashier details:", data);
      return data;

    } catch (error) {
      console.error("❌ Cashier details error:", error);
      throw error;
    }
  },

  /* ============================
   DELETE CASHIER
   DELETE /users/:id
============================ */
  deleteCashier: async (user_id) => {
    try {
      console.log("📡 Deleting cashier:", user_id);

      const data = await api.delete(`/users/${user_id}`);

      console.log("✅ Cashier deleted:", data);
      return data;

    } catch (error) {
      console.error("❌ Delete cashier error:", error);
      throw error;
    }
  },

  /* ============================
     ACTIVATE CASHIER
  ============================ */
  activateCashier: async (cashier_id) => {
    try {
      console.log("📡 Activating cashier:", cashier_id);

      const data = await api.patch("/api/v1/activate_cashier", null, {
        params: { cashier_id },
      });

      console.log("✅ Cashier activated:", data);
      return data;

    } catch (error) {
      console.error("❌ Activate error:", error);
      throw error;
    }
  },

  /* ============================
     DEACTIVATE CASHIER
  ============================ */
  deactivateCashier: async (cashier_id) => {
    try {
      console.log("📡 Deactivating cashier:", cashier_id);

      const data = await api.patch("/api/v1/deactivate_cashier", null, {
        params: { cashier_id },
      });

      console.log("✅ Cashier deactivated:", data);
      return data;

    } catch (error) {
      console.error("❌ Deactivate error:", error);
      throw error;
    }
  },

  /* ============================
     FRAUD ALERT
  ============================ */
  getFraudAlert: async (cashier_id) => {
    try {
      console.log("📡 Fetching fraud alert:", cashier_id);

      const data = await api.get("/api/v1/fraud_alert", {
        params: { cashier_id },
      });

      console.log("✅ Fraud alert:", data);
      return data;

    } catch (error) {
      console.error("❌ Fraud alert error:", error);
      throw error;
    }
  },

  /* ============================
     STAMP TREND
  ============================ */
  getStampTrend: async (cashier_id, days = 30) => {
    try {
      console.log("📡 Fetching stamp trend:", cashier_id, days);

      const data = await api.get("/api/v1/stamp_trend", {
        params: { cashier_id, days },
      });

      console.log("✅ Stamp trend:", data);
      return data;

    } catch (error) {
      console.error("❌ Stamp trend error:", error);
      throw error;
    }
  },

  /* ============================
     REDEEM TREND
  ============================ */
  getRedeemTrend: async (cashier_id, days = 30) => {
    try {
      console.log("📡 Fetching redeem trend:", cashier_id, days);

      const data = await api.get("/api/v1/redeem_trend", {
        params: { cashier_id, days },
      });

      console.log("✅ Redeem trend:", data);
      return data;

    } catch (error) {
      console.error("❌ Redeem trend error:", error);
      throw error;
    }
  },

  /* ============================
     SHIFT DETAILS
  ============================ */
  getShiftDetails: async (cashier_id) => {
    try {
      console.log("📡 Fetching shift details:", cashier_id);

      const data = await api.get("/api/v1/shift_details", {
        params: { cashier_id },
      });

      console.log("✅ Shift details:", data);
      return data;

    } catch (error) {
      console.error("❌ Shift error:", error);
      throw error;
    }
  },

  /* ============================
     ACTIVITY SUMMARY (24H)
  ============================ */
  getActivitySummary24h: async (cashier_id) => {
    try {
      console.log("📡 Fetching activity summary:", cashier_id);

      const data = await api.get("/api/v1/activity_summary_24h", {
        params: { cashier_id },
      });

      console.log("✅ Activity summary:", data);
      return data;

    } catch (error) {
      console.error("❌ Activity error:", error);
      throw error;
    }
  },

  /* ============================
     CASHIER REVIEWS
  ============================ */
  getCashierReviews: async (cashier_id) => {
    try {
      console.log("📡 Fetching cashier reviews:", cashier_id);

      const data = await api.get("/api/v1/cashier_reviews", {
        params: { cashier_id },
      });

      console.log("✅ Reviews:", data);
      return data;

    } catch (error) {
      console.error("❌ Reviews error:", error);
      throw error;
    }
  },

  /* ============================
     RESET PASSWORD
  ============================ */
  resetCashierPassword: async (user_id, password) => {
    try {
      console.log("📡 Resetting password for:", user_id);

      const data = await api.patch(
        `/api/v1/users/${user_id}/reset_password_by_admin`,
        { password }
      );

      console.log("✅ Password reset success:", data);
      return data;

    } catch (error) {
      console.error("❌ Password reset error:", error);
      throw error;
    }
  },
  /* ============================
     UPDATE CASHIER PROFILE
     PATCH /api/v1/edit_profile
  ============================ */
  updateCashierPersonalInfo: async (
    user_id,
    payload,
    avatarFile
  ) => {
    try {

      console.log("📡 Updating cashier profile:", user_id);

      const formData = new FormData();

      // ✅ Backend required fields
      formData.append("user_id", user_id);
      formData.append("full_name", payload.full_name);
      formData.append("email", payload.email);

      // ✅ Avatar file
      if (avatarFile) {
        formData.append("avatar", avatarFile);
      }

      const data = await api.patch(
        "/api/v1/edit_profile",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("✅ Cashier profile updated:", data);

      return data;

    } catch (error) {

      console.error("❌ Update failed:", error);

      throw error;
    }
  },

  /* ============================
     CASHIER STATS
  ============================ */
  getCashierStats: async (user_id) => {
    try {
      console.log("📡 Fetching cashier stats for user_id:", user_id);

      const data = await api.get("/api/v1/cashier/stats", {
        params: { user_id },
      });

      console.log("✅ Cashier stats success:", data);
      return data; // ✅ FIX
    } catch (error) {
      console.error("❌ Error fetching cashier stats:", error);
      throw error;
    }
  },

  /* ============================
     UPDATE CASHIER PERSONAL INFO + AVATAR
  ============================ */

  /* ============================
     CASHIER ACTIVITIES
  ============================ */
  getCashierActivities: async (user_id) => {
    try {
      console.log("📡 Fetching cashier activities for user_id:", user_id);

      const data = await api.get("/api/v1/cashier/activities", {
        params: { user_id },
      });

      console.log("✅ Cashier activities success:", data);
      return data; // ✅ FIX
    } catch (error) {
      console.error("❌ Error fetching cashier activities:", error);
      throw error;
    }
  },

  /* ============================
     CASHIER HISTORY DASHBOARD
     GET /cashier/full_dashboard
  ============================ */
  getCashierHistoryDashboard: async (user_id) => {
    try {
      console.log("📡 Fetching cashier history dashboard for user_id:", user_id);

      const data = await api.get("/api/v1/cashier/full_dashboard", {
        params: { user_id },
      });

      console.log("✅ Cashier history dashboard success:", data);
      return data;
    } catch (error) {
      console.error("❌ Cashier history dashboard failed:", error);
      throw error;
    }
  },


};

export default cashierProfileService;
