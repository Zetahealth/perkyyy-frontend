import api from "../../utils/api";

/**
 * ===============================
 * 👤 USER DASHBOARD SERVICE
 * ===============================
 * Handles user dashboard APIs
 */

const userDashboardService = {
  // GET - /api/v1/user/dashboard?user_id=11
  getUserInfos: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [User Dashboard] Fetching dashboard", { user_id });

    try {
      const res = await api.get("/api/v1/user/dashboard", {
        params: { user_id },
      });

      console.log("✅ [User Dashboard] Fetch success", res);
      return res;
    } catch (err) {
      console.error("❌ [User Dashboard] Fetch failed", err);
      throw err;
    }
  },
};

export default userDashboardService;
