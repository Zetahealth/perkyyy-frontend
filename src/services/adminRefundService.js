import api from "../utils/api";

/**
 * ===============================
 * 💸 ADMIN REFUNDS & DISPUTES SERVICE
 * ===============================
 * Handles Refunds, Disputes, Chargebacks & Refund Analytics
 */

const adminRefundService = {
  /* ======================================================
     🔄 REFUNDS
  ====================================================== */

  // GET - /api/v1/admin/refunds
  getRefunds: async () => {
    try {
      console.log("📡 [Refunds] Fetching refunds");
      const res = await api.get("/api/v1/admin/refunds");
      console.log("✅ [Refunds] Fetch success", res);
      return res;
    } catch (error) {
      console.error("❌ [Refunds] Fetch failed", error);
      throw error;
    }
  },

  // GET - /api/v1/admin/refunds/:id
  getRefundById: async (id) => {
    try {
      console.log("📡 [Refunds] Fetch refund by id", id);
      const res = await api.get(`/api/v1/admin/refunds/${id}`);
      console.log("✅ [Refunds] Fetch by id success", res);
      return res;
    } catch (error) {
      console.error("❌ [Refunds] Fetch by id failed", error);
      throw error;
    }
  },

  // PATCH - /api/v1/admin/refunds/:id/process_refund
  processRefund: async (id) => {
    try {
      console.log("📡 [Refunds] Processing refund", id);
      const res = await api.patch(
        `/api/v1/admin/refunds/${id}/process_refund`
      );
      console.log("✅ [Refunds] Process success", res);
      return res;
    } catch (error) {
      console.error("❌ [Refunds] Process failed", error);
      throw error;
    }
  },

  /* ======================================================
     ⚠️ DISPUTES
  ====================================================== */

  // GET - /api/v1/admin/disputes
  getDisputes: async () => {
    try {
      console.log("📡 [Disputes] Fetching disputes");
      const res = await api.get("/api/v1/admin/disputes");
      console.log("✅ [Disputes] Fetch success", res);
      return res;
    } catch (error) {
      console.error("❌ [Disputes] Fetch failed", error);
      throw error;
    }
  },

  // POST - /api/v1/admin/disputes
  createDispute: async (payload) => {
    try {
      console.log("📡 [Disputes] Creating dispute", payload);
      const res = await api.post("/api/v1/admin/disputes", payload);
      console.log("✅ [Disputes] Create success", res);
      return res;
    } catch (error) {
      console.error("❌ [Disputes] Create failed", error);
      throw error;
    }
  },

  /* ======================================================
     🚨 CHARGEBACKS
  ====================================================== */

  // GET - /api/v1/admin/chargebacks
  getChargebacks: async () => {
    try {
      console.log("📡 [Chargebacks] Fetching chargebacks");
      const res = await api.get("/api/v1/admin/chargebacks");
      console.log("✅ [Chargebacks] Fetch success", res);
      return res;
    } catch (error) {
      console.error("❌ [Chargebacks] Fetch failed", error);
      throw error;
    }
  },

  /* ======================================================
     📊 DASHBOARD ANALYTICS
  ====================================================== */

  // GET - /api/v1/admin/dashboard_analytics/summary
  getDashboardSummary: async () => {
    try {
      console.log("📡 [Refund Analytics] Fetching summary");
      const res = await api.get(
        "/api/v1/admin/dashboard_analytics/summary"
      );
      console.log("✅ [Refund Analytics] Summary success", res);
      return res;
    } catch (error) {
      console.error("❌ [Refund Analytics] Summary failed", error);
      throw error;
    }
  },

  // GET - /api/v1/admin/dashboard_analytics/refund_volume
  getRefundVolume: async () => {
    try {
      console.log("📡 [Refund Analytics] Fetching refund volume");
      const res = await api.get(
        "/api/v1/admin/dashboard_analytics/refund_volume"
      );
      console.log("✅ [Refund Analytics] Refund volume success", res);
      return res;
    } catch (error) {
      console.error("❌ [Refund Analytics] Refund volume failed", error);
      throw error;
    }
  },

  // GET - /api/v1/admin/dashboard_analytics/chargebacks_by_channel
  getChargebacksByChannel: async () => {
    try {
      console.log("📡 [Refund Analytics] Fetching chargebacks by channel");
      const res = await api.get(
        "/api/v1/admin/dashboard_analytics/chargebacks_by_channel"
      );
      console.log("✅ [Refund Analytics] Chargebacks by channel success", res);
      return res;
    } catch (error) {
      console.error(
        "❌ [Refund Analytics] Chargebacks by channel failed",
        error
      );
      throw error;
    }
  },

  // GET - /api/v1/admin/dashboard_analytics/dispute_outcomes
  getDisputeOutcomes: async () => {
    try {
      console.log("📡 [Refund Analytics] Fetching dispute outcomes");
      const res = await api.get(
        "/api/v1/admin/dashboard_analytics/dispute_outcomes"
      );
      console.log("✅ [Refund Analytics] Dispute outcomes success", res);
      return res;
    } catch (error) {
      console.error(
        "❌ [Refund Analytics] Dispute outcomes failed",
        error
      );
      throw error;
    }
  },

  // GET - /api/v1/admin/dashboard_analytics/refund_aging
  getRefundAging: async () => {
    try {
      console.log("📡 [Refund Analytics] Fetching refund aging");
      const res = await api.get(
        "/api/v1/admin/dashboard_analytics/refund_aging"
      );
      console.log("✅ [Refund Analytics] Refund aging success", res);
      return res;
    } catch (error) {
      console.error("❌ [Refund Analytics] Refund aging failed", error);
      throw error;
    }
  },

  /* ======================================================
     ⚙️ REFUND SETTINGS
  ====================================================== */

  // GET - /api/v1/admin/refund_settings
  getRefundSettings: async () => {
    try {
      console.log("📡 [Refund Settings] Fetching settings");
      const res = await api.get("/api/v1/admin/refund_settings");
      console.log("✅ [Refund Settings] Fetch success", res);
      return res.data;
    } catch (error) {
      console.error("❌ [Refund Settings] Fetch failed", error);
      throw error;
    }
  },

  // PUT - /api/v1/admin/refund_settings
  updateRefundSettings: async (payload) => {
    try {
      console.log("📡 [Refund Settings] Updating settings", payload);
      const res = await api.put("/api/v1/admin/refund_settings", payload);
      console.log("✅ [Refund Settings] Update success", res);
      return res;
    } catch (error) {
      console.error("❌ [Refund Settings] Update failed", error);
      throw error;
    }
  },

  /* ======================================================
     🙋 USER REFUND REQUESTS
  ====================================================== */

  // POST - /api/v1/refund_requests
  createRefundRequest: async (payload) => {
    try {
      console.log("📡 [Refund Requests] Creating refund request", payload);
      const res = await api.post("/api/v1/refund_requests", payload);
      console.log("✅ [Refund Requests] Create success", res);
      return res;
    } catch (error) {
      console.error("❌ [Refund Requests] Create failed", error);
      throw error;
    }
  },

  /* ======================================================
   💸 PAYOUT ACTIONS
====================================================== */

// POST - rerun failed payouts
rerunFailedPayouts: async () => {
  try {
    console.log("📡 [Payouts] Rerun failed");
    const res = await api.post("/api/v1/payouts/rerun_failed");
    return res;
  } catch (error) {
    console.error("❌ [Payouts] Rerun failed error", error);
    throw error;
  }
},

// POST - move to processing
moveToProcessingPayouts: async () => {
  try {
    console.log("📡 [Payouts] Move to processing");
    const res = await api.post("/api/v1/payouts/move_to_processing");
    return res;
  } catch (error) {
    console.error("❌ [Payouts] Move failed", error);
    throw error;
  }
},
};

export default adminRefundService;
