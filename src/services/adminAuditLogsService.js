import api from "../utils/api";

/**
 * ============================
 * ADMIN AUDIT LOGS SERVICE
 * ============================
 * Handles all Admin Audit Log APIs
 */

const adminAuditLogsService = {
  /* ============================
     SUMMARY
     GET /admin/audit_logs/summary
  ============================ */
  getAuditSummary: async () => {
    try {
      console.log("📡 Fetching audit logs summary...");

      const data = await api.get("/api/v1/admin/audit_logs/summary");

      console.log("✅ Audit summary success:", data);
      return data;
    } catch (error) {
      console.error("❌ Audit summary failed:", error);
      throw error;
    }
  },

  /* ============================
     ACTIVITY FREQUENCY
     GET /admin/audit_logs/activity_frequency
  ============================ */
  getActivityFrequency: async () => {
    try {
      console.log("📡 Fetching audit activity frequency...");

      const data = await api.get("/api/v1/admin/audit_logs/activity_frequency");

      console.log("✅ Activity frequency success:", data);
      return data;
    } catch (error) {
      console.error("❌ Activity frequency failed:", error);
      throw error;
    }
  },

  /* ============================
     ACTIONS BREAKDOWN
     GET /admin/audit_logs/actions_breakdown
  ============================ */
  getActionsBreakdown: async () => {
    try {
      console.log("📡 Fetching audit actions breakdown...");

      const data = await api.get("/api/v1/admin/audit_logs/actions_breakdown");

      console.log("✅ Actions breakdown success:", data);
      return data;
    } catch (error) {
      console.error("❌ Actions breakdown failed:", error);
      throw error;
    }
  },

  /* ============================
     RECORD DISTRIBUTION
     GET /admin/audit_logs/record_distribution
  ============================ */
  getRecordDistribution: async () => {
    try {
      console.log("📡 Fetching audit record distribution...");

      const data = await api.get("/api/v1/admin/audit_logs/record_distribution");

      console.log("✅ Record distribution success:", data);
      return data;
    } catch (error) {
      console.error("❌ Record distribution failed:", error);
      throw error;
    }
  },

  /* ============================
     TOP ACTORS
     GET /admin/audit_logs/top_actors
  ============================ */
  getTopActors: async () => {
    try {
      console.log("📡 Fetching top audit actors...");

      const data = await api.get("/api/v1/admin/audit_logs/top_actors");

      console.log("✅ Top actors success:", data);
      return data;
    } catch (error) {
      console.error("❌ Top actors failed:", error);
      throw error;
    }
  },

  /* ============================
     FILTER OPTIONS
     GET /admin/audit_logs/filters
  ============================ */
  getAuditFilters: async () => {
    try {
      console.log("📡 Fetching audit filters...");

      const data = await api.get("/api/v1/admin/audit_logs/filters");

      console.log("✅ Audit filters success:", data);
      return data;
    } catch (error) {
      console.error("❌ Audit filters failed:", error);
      throw error;
    }
  },

  /* ============================
     SINGLE AUDIT LOG
     GET /admin/audit_logs/:id
  ============================ */
  getAuditLogById: async (id) => {
    try {
      console.log("📡 Fetching audit log by ID:", id);

      const data = await api.get(`/api/v1/admin/audit_logs/${id}`);

      console.log("✅ Audit log detail success:", data);
      return data;
    } catch (error) {
      console.error("❌ Audit log detail failed:", error);
      throw error;
    }
  },

  /* ============================
     AUDIT LOG LIST (WITH FILTERS)
     GET /admin/audit_logs
  ============================ */
  getAuditLogs: async (params = {}) => {
    try {
      console.log("📡 Fetching audit logs list with params:", params);

      const data = await api.get("/api/v1/admin/audit_logs", {
        params,
      });

      console.log("✅ Audit logs list success:", data);
      return data;
    } catch (error) {
      console.error("❌ Audit logs list failed:", error);
      throw error;
    }
  },

  /* ============================
     EXPORT CSV
     GET /admin/audit_logs/export.csv
  ============================ */
exportAuditLogsCSV: async (params = {}) => {
  try {
    const res = await api.get("/api/v1/admin/audit_logs/export.csv", {
      params: {
        ...params,
        _t: Date.now(), // ✅ cache buster
      },
      responseType: "blob",
      headers: {
        "Cache-Control": "no-cache",
      },
    });

    return res.data;
  } catch (error) {
    throw error;
  }
},

  /* ============================
     EXPORT JSON
     GET /admin/audit_logs/export.json
  ============================ */
exportAuditLogsJSON: async (params = {}) => {
  try {
    const res = await api.get("/api/v1/admin/audit_logs/export.json", {
      params: {
        ...params,
        _t: Date.now(), // ✅ VERY IMPORTANT
      },
      responseType: "blob",
      headers: {
        "Cache-Control": "no-cache",
      },
    });

    return res.data;
  } catch (error) {
    throw error;
  }
},
};

export default adminAuditLogsService;
