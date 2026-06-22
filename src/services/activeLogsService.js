import api from "../utils/api";

/**
 * 📜 ACTIVE LOGS API SERVICE
 * Console logs added for debugging & verification
 */

const activeLogsService = {

  // 📄 Get all logs
  getLogs: async (params = {}) => {
    try {
      console.log("📡 [ActiveLogsService] Fetching logs...", params);
      const res = await api.get("/api/v1/active_logs", { params });
      console.log("✅ [ActiveLogsService] Logs response:", res);
      return res?.logs || res?.data || res || [];
    } catch (err) {
      console.error("❌ [ActiveLogsService] getLogs error:", err);
      throw err;
    }
  },

  // 📊 Summary
  getSummary: async () => {
    try {
      console.log("📡 [ActiveLogsService] Fetching summary...");
      const res = await api.get("/api/v1/active_logs/summary");
      console.log("✅ [ActiveLogsService] Summary response:", res);
      return res;
    } catch (err) {
      console.error("❌ [ActiveLogsService] getSummary error:", err);
      throw err;
    }
  },

  // 🧩 Actions breakdown
  getActionsBreakdown: async () => {
    try {
      console.log("📡 [ActiveLogsService] Fetching actions breakdown...");
      const res = await api.get("/api/v1/active_logs/actions_breakdown");
      console.log("✅ [ActiveLogsService] Actions breakdown response:", res);
      return res;
    } catch (err) {
      console.error("❌ [ActiveLogsService] getActionsBreakdown error:", err);
      throw err;
    }
  },

  // 📈 Activity trend
  getActivityTrend: async () => {
    try {
      console.log("📡 [ActiveLogsService] Fetching activity trend...");
      const res = await api.get("/api/v1/active_logs/activity_trend");
      console.log("✅ [ActiveLogsService] Activity trend response:", res);
      return res;
    } catch (err) {
      console.error("❌ [ActiveLogsService] getActivityTrend error:", err);
      throw err;
    }
  },

  // 📥 Export logs
  exportLogs: async () => {
    try {
      console.log("📡 [ActiveLogsService] Exporting logs...");
      const res = await api.get("/api/v1/active_logs/export", {
        responseType: "blob",
      });
      console.log("✅ [ActiveLogsService] Export logs response");
      return res;
    } catch (err) {
      console.error("❌ [ActiveLogsService] exportLogs error:", err);
      throw err;
    }
  },
};

export default activeLogsService;
