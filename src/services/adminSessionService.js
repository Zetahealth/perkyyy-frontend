import api from "../utils/api";

/**
 * ===============================
 * 🧭 ADMIN SESSION SERVICE
 * ===============================
 * Handles session analytics & logs
 * All contextual values (user_id) are sent via QUERY PARAMS
 */

const adminSessionService = {
  /* ======================================================
     📊 SESSION ANALYTICS
  ====================================================== */

  // GET - /api/v1/admin/sessions/summary?user_id=21
  getSessionSummary: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getSessionSummary]", { user_id });

    try {
      return await api.get("/api/v1/admin/sessions/summary", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getSessionSummary] failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/sessions/activity?user_id=21
  getSessionActivity: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getSessionActivity]", { user_id });

    try {
      return await api.get("/api/v1/admin/sessions/activity", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getSessionActivity] failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/sessions/platform_distribution?user_id=21
  getPlatformDistribution: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getPlatformDistribution]", { user_id });

    try {
      return await api.get("/api/v1/admin/sessions/platform_distribution", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getPlatformDistribution] failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/sessions/devices?user_id=21
  getDeviceDistribution: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getDeviceDistribution]", { user_id });

    try {
      return await api.get("/api/v1/admin/sessions/devices", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getDeviceDistribution] failed", err);
      throw err;
    }
  },

  /* ======================================================
     📋 SESSION LIST & EXPORT
  ====================================================== */

  // GET - /api/v1/admin/sessions?user_id=21
  getAllSessions: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getAllSessions]", { user_id });

    try {
      return await api.get("/api/v1/admin/sessions", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getAllSessions] failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/sessions/export?format=csv&user_id=21
  exportSessions: async ({ user_id, format = "csv" }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [exportSessions]", { user_id, format });

    try {
      return await api.get("/api/v1/admin/sessions/export", {
        params: { user_id, format },
        responseType: "blob",
      });
    } catch (err) {
      console.error("❌ [exportSessions] failed", err);
      throw err;
    }
  },
};

export default adminSessionService;
