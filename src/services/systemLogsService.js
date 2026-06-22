import api from "../utils/api";

/**
 * 📜 SYSTEM LOGS API SERVICE
 * Aligned exactly with backend routes
 */

const systemLogsService = {

  /* ============================
     📊 SUMMARY & ANALYTICS
  ============================ */

  // 🔹 Logs summary
  getSummary: async () => {
  try {
    console.log("📡 SystemLogs | Fetching summary");
    const res = await api.get("/api/v1/system_logs/summary");
    console.log("✅ SystemLogs | Summary success", res);
    return res;
  } catch (error) {
    console.error("❌ SystemLogs | Summary failed", error);
    throw error;
  }
},


  // 🔹 Severity trend
  getSeverityTrend: async () => {
    try {
      console.log("📡 SystemLogs | Fetching severity trend");
      const res = await api.get("/api/v1/system_logs/severity_trend");
      console.log("✅ SystemLogs | Severity trend success", res);
      return res;
    } catch (error) {
      console.error("❌ SystemLogs | Severity trend failed", error);
      throw error;
    }
  },

  // 🔹 Top sources
  getTopSources: async () => {
    try {
      console.log("📡 SystemLogs | Fetching top sources");
      const res = await api.get("/api/v1/system_logs/top_sources");
      console.log("✅ SystemLogs | Top sources success", res);
      return res;
    } catch (error) {
      console.error("❌ SystemLogs | Top sources failed", error);
      throw error;
    }
  },

  // 🔹 Security stats
  getSecurityStats: async () => {
    try {
      console.log("📡 SystemLogs | Fetching security stats");
      const res = await api.get("/api/v1/system_logs/security_stats");
      console.log("✅ SystemLogs | Security stats success", res);
      return res;
    } catch (error) {
      console.error("❌ SystemLogs | Security stats failed", error);
      throw error;
    }
  },

  /* ============================
     📋 LOG RECORDS
  ============================ */

  // 🔹 All logs
  getLogs: async (params = {}) => {
    try {
      console.log("📡 SystemLogs | Fetching logs", params);
      const res = await api.get("/api/v1/system_logs", { params });
      console.log("✅ SystemLogs | Logs fetch success", res);
      return res;
    } catch (error) {
      console.error("❌ SystemLogs | Logs fetch failed", error);
      throw error;
    }
  },

  // 🔹 Single log
  getLogById: async (id) => {
    try {
      console.log(`📡 SystemLogs | Fetching log ID ${id}`);
      const res = await api.get(`/api/v1/system_logs/${id}`);
      console.log("✅ SystemLogs | Log fetch success", res);
      return res;
    } catch (error) {
      console.error(`❌ SystemLogs | Log fetch failed (ID ${id})`, error);
      throw error;
    }
  },

  // 🔹 Create log
  createLog: async (payload) => {
    try {
      console.log("📡 SystemLogs | Creating log", payload);
      const res = await api.post("/api/v1/system_logs", payload);
      console.log("✅ SystemLogs | Create success", res);
      return res;
    } catch (error) {
      console.error("❌ SystemLogs | Create failed", error);
      throw error;
    }
  },

  /* ============================
     📤 EXPORTS
  ============================ */

  exportCSV: async () => {
    try {
      console.log("📡 SystemLogs | Exporting CSV");
      const res = await api.get("/api/v1/system_logs/export_csv", {
        responseType: "blob",
      });
      console.log("✅ SystemLogs | CSV export success");
      return res;
    } catch (error) {
      console.error("❌ SystemLogs | CSV export failed", error);
      throw error;
    }
  },

  exportPDF: async () => {
    try {
      console.log("📡 SystemLogs | Exporting PDF");
      const res = await api.get("/api/v1/system_logs/export_pdf", {
        responseType: "blob",
      });
      console.log("✅ SystemLogs | PDF export success");
      return res;
    } catch (error) {
      console.error("❌ SystemLogs | PDF export failed", error);
      throw error;
    }
  },
};


export default systemLogsService;
