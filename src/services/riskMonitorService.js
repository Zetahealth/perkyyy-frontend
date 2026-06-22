import api from "../utils/api";

/**
 * 🚨 RISK MONITOR SERVICE
 * Handles dashboard, risks, audit logs, trends & actions
 */

const riskMonitorService = {

  /* ======================================================
     📊 DASHBOARD SUMMARY
  ====================================================== */
  getDashboardSummary: async () => {
    try {
      console.log("📡 Risk | Fetching dashboard summary");
      const res = await api.get("/api/v1/risk/dashboard/summary");
      console.log("✅ Risk | Dashboard summary success", res);
      return res;
    } catch (error) {
      console.error("❌ Risk | Dashboard summary failed", error);
      throw error;
    }
  },

  /* ======================================================
     🧮 SEVERITY DISTRIBUTION
  ====================================================== */
  getSeverityDistribution: async () => {
    try {
      console.log("📡 Risk | Fetching severity distribution");
      const res = await api.get(
        "/api/v1/risk/risk_events/severity_distribution"
      );
      console.log("✅ Risk | Severity distribution success", res);
      return res;
    } catch (error) {
      console.error("❌ Risk | Severity distribution failed", error);
      throw error;
    }
  },

  /* ======================================================
     📈 RISK EVENTS TREND
  ====================================================== */
  getRiskEventsTrend: async () => {
    try {
      console.log("📡 Risk | Fetching risk events trend");
      const res = await api.get("/api/v1/risk/risk_events/trend");
      console.log("✅ Risk | Risk trend success", res);
      return res;
    } catch (error) {
      console.error("❌ Risk | Risk trend failed", error);
      throw error;
    }
  },

  /* ======================================================
     🚨 RISKS LIST
  ====================================================== */
  getRisks: async (params = {}) => {
    try {
      console.log("📡 Risk | Fetching risks", params);
      const res = await api.get("/api/v1/risk/risks", { params });
      console.log("✅ Risk | Risks fetch success", res);
      return res;
    } catch (error) {
      console.error("❌ Risk | Risks fetch failed", error);
      throw error;
    }
  },

  /* ======================================================
     ➕ CREATE RISK
  ====================================================== */
  createRisk: async (payload) => {
    try {
      console.log("📡 Risk | Creating risk", payload);
      const res = await api.post("/api/v1/risk/risks", payload);
      console.log("✅ Risk | Create risk success", res);
      return res;
    } catch (error) {
      console.error("❌ Risk | Create risk failed", error);
      throw error;
    }
  },

  /* ======================================================
     ⛔ BLOCK ENTITY
  ====================================================== */
  blockEntity: async (payload) => {
    try {
      console.log("📡 Risk | Blocking entity", payload);
      const res = await api.post("/api/v1/risk/blocked_entities", payload);
      console.log("✅ Risk | Block entity success", res);
      return res;
    } catch (error) {
      console.error("❌ Risk | Block entity failed", error);
      throw error;
    }
  },

  /* ======================================================
     📜 AUDIT LOGS
  ====================================================== */
  getAuditLogs: async () => {
    try {
      console.log("📡 Risk | Fetching audit logs");
      const res = await api.get("/api/v1/risk/audit_logs");
      console.log("✅ Risk | Audit logs success", res);
      return res;
    } catch (error) {
      console.error("❌ Risk | Audit logs failed", error);
      throw error;
    }
  },

  /* ======================================================
     📤 EXPORT REPORT
  ====================================================== */
  exportRisks: async () => {
    try {
      console.log("📡 Risk | Exporting risk report");
      const res = await api.get("/api/v1/risk/export", {
        responseType: "blob",
      });
      console.log("✅ Risk | Export success");
      return res;
    } catch (error) {
      console.error("❌ Risk | Export failed", error);
      throw error;
    }
  },
};

export default riskMonitorService;
