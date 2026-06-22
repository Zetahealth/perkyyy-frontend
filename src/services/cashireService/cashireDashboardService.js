import api from "../../utils/api";

/**
 * 🧾 CASHIER DASHBOARD SERVICE
 * Fetches dashboard analytics for cashier
 */
const cashireDashboardService = {
  getCashireDashboard: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [Cashier Dashboard] fetching", { user_id });

    try {
      const res = await api.get("/api/v1/cashier/dashboard", {
        params: { user_id }, // ✅ FIXED
      });

      console.log("✅ [Cashier Dashboard] Fetch success", res);
      return res;
    } catch (err) {
      console.error("❌ [Cashier Dashboard] Fetch failed", err);
      throw err;
    }
  },

    /**
   * 📊 Get Current Shift Details
   */
  getShiftDetails: async ({ cashier_id }) => {
    if (!cashier_id) {
      throw new Error("cashier_id is required");
    }

    console.log("📡 [Shift Details] Request", { cashier_id });

    try {
      const res = await api.get("/api/v1/shift_details", {
        params: { cashier_id }, // ✅ FIX
      });

      console.log("✅ [Shift Details] Success", res);
      return res;

    } catch (err) {
      console.error("❌ [Shift Details] Failed", err);
      throw err;
    }
  },
  
  /**
   * ▶️ Start Shift
   */
  startShift: async ({ cashier_id }) => {
    if (!cashier_id) {
      throw new Error("cashier_id is required");
    }

    console.log("📡 [Start Shift] Request", { cashier_id });

    try {
      const res = await api.post("/api/v1/start_shift", null, {
        params: { cashier_id }, // ✅ query param
      });

      console.log("✅ [Start Shift] Success", res);
      return res;

    } catch (err) {
      console.error("❌ [Start Shift] Failed", err);
      throw err;
    }
  },

  /**
   * ⏹ End Shift
   */
  endShift: async ({ cashier_id }) => {
    if (!cashier_id) {
      throw new Error("cashier_id is required");
    }

    console.log("📡 [End Shift] Request", { cashier_id });

    try {
      const res = await api.post("/api/v1/end_shift", null, {
        params: { cashier_id }, // ✅ query param
      });

      console.log("✅ [End Shift] Success", res);
      return res;

    } catch (err) {
      console.error("❌ [End Shift] Failed", err);
      throw err;
    }
  },

};

export default cashireDashboardService;
