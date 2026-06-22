import api from "../utils/api";

/**
 * 💬 CHAT MONITORING SERVICE
 * Centralized API layer for chat moderation & analytics
 */

const chatMonitoringService = {

  /* ============================
     📋 CHAT LIST & DETAILS
  ============================ */

  // Get chats (optionally filtered by status)
  getChats: async (params = {}) => {
    console.log("📡 [getChats] Request started", params);
    try {
      const res = await api.get("/api/v1/chat_monitorings", { params });
      console.log("✅ [getChats] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getChats] Failed", {
        params,
        error: err?.response || err,
      });
      throw err;
    }
  },

  // Get single chat by ID
  getChatById: async (id) => {
    console.log(`📡 [getChatById] Request started | id=${id}`);
    try {
      const res = await api.get(`/api/v1/chat_monitorings/${id}`);
      console.log("✅ [getChatById] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getChatById] Failed", {
        id,
        error: err?.response || err,
      });
      throw err;
    }
  },

  /* ============================
     🚩 MODERATION ACTIONS
  ============================ */

  // Flag chat
  flagChat: async (chatId, payload) => {
    console.log("📡 [flagChat] Request started", { chatId, payload });
    try {
      const res = await api.post(
        `/api/v1/chat_monitorings/${chatId}/flag`,
        payload
      );
      console.log("✅ [flagChat] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [flagChat] Failed", {
        chatId,
        payload,
        error: err?.response || err,
      });
      throw err;
    }
  },

  // Escalate chat
  escalateChat: async (chatId, payload) => {
    console.log("📡 [escalateChat] Request started", { chatId, payload });
    try {
      const res = await api.post(
        `/api/v1/chat_monitorings/${chatId}/escalate`,
        payload
      );
      console.log("✅ [escalateChat] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [escalateChat] Failed", {
        chatId,
        payload,
        error: err?.response || err,
      });
      throw err;
    }
  },

  /* ============================
     💬 CHAT MESSAGES
  ============================ */

  // Send message
  sendMessage: async (payload) => {
    console.log("📡 [sendMessage] Request started", payload);
    try {
      const res = await api.post("/api/v1/chat_messages", payload);
      console.log("✅ [sendMessage] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [sendMessage] Failed", {
        payload,
        error: err?.response || err,
      });
      throw err;
    }
  },

  /* ============================
     📊 ANALYTICS
  ============================ */

  // Summary (used for KPIs)
  getSummary: async () => {
    console.log("📡 [getSummary] Request started");
    try {
      const res = await api.get("/api/v1/chat_monitorings", {
        params: { summary: true },
      });
      console.log("✅ [getSummary] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getSummary] Failed", err?.response || err);
      throw err;
    }
  },

  // Analytics summary
  getAnalyticsSummary: async () => {
    console.log("📡 [getAnalyticsSummary] Request started");
    try {
      const res = await api.get("/api/v1/chat_analytics/summary");
      console.log("✅ [getAnalyticsSummary] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getAnalyticsSummary] Failed", err?.response || err);
      throw err;
    }
  },

  // Volume chart
  getVolume: async () => {
    console.log("📡 [getVolume] Request started");
    try {
      const res = await api.get("/api/v1/chat_analytics/volume");
      console.log("✅ [getVolume] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getVolume] Failed", err?.response || err);
      throw err;
    }
  },

  // Chats by role
  getByRole: async () => {
    console.log("📡 [getByRole] Request started");
    try {
      const res = await api.get("/api/v1/chat_analytics/by_role");
      console.log("✅ [getByRole] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getByRole] Failed", err?.response || err);
      throw err;
    }
  },

  // Escalation rate
  getEscalationRate: async () => {
    console.log("📡 [getEscalationRate] Request started");
    try {
      const res = await api.get("/api/v1/chat_analytics/escalation_rate");
      console.log("✅ [getEscalationRate] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getEscalationRate] Failed", err?.response || err);
      throw err;
    }
  },
};

export default chatMonitoringService;
