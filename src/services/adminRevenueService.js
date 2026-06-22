import api from "../utils/api";

/**
 * ============================
 * REVENUE SERVICE
 * ============================
 * Handles Revenue, Transactions, Trends, Breakdowns & Settlements APIs
 */

const adminRevenueService = {
  /* ============================
     MERCHANT REVENUES
  ============================ */
getMerchantRevenues: async () => {
  try {
    const res = await api.get("/api/v1/merchant_revenues");
    console.log("✅ getMerchantRevenues success:", res);
    return res || [];
  } catch (error) {
    console.error("❌ getMerchantRevenues error:", error);
    return [];
  }
},


  createMerchantRevenue: async (payload) => {
    try {
      const res = await api.post("/api/v1/merchant_revenues", payload);
      console.log("✅ createMerchantRevenue success:", res);
      return res;
    } catch (error) {
      console.error("❌ createMerchantRevenue error:", error);
      throw error;
    }
  },

  updateMerchantRevenue: async (id, payload) => {
    try {
      const res = await api.put(`/api/v1/merchant_revenues/${id}`, payload);
      console.log("✅ updateMerchantRevenue success:", res);
      return res;
    } catch (error) {
      console.error("❌ updateMerchantRevenue error:", error);
      throw error;
    }
  },

  deleteMerchantRevenue: async (id) => {
    try {
      const res = await api.delete(`/api/v1/merchant_revenues/${id}`);
      console.log("✅ deleteMerchantRevenue success:", res);
      return res;
    } catch (error) {
      console.error("❌ deleteMerchantRevenue error:", error);
      throw error;
    }
  },

  /* ============================
     REVENUE TRANSACTIONS
  ============================ */
getRevenueTransactions: async () => {
  try {
    const res = await api.get("/api/v1/revenue_transactions");
    console.log("✅ getRevenueTransactions success:", res);
    return res || [];
  } catch (error) {
    console.error("❌ getRevenueTransactions error:", error);
    return [];
  }
},

  createRevenueTransaction: async (payload) => {
    try {
      const res = await api.post("/api/v1/revenue_transactions", payload);
      console.log("✅ createRevenueTransaction success:", res);
      return res;
    } catch (error) {
      console.error("❌ createRevenueTransaction error:", error);
      throw error;
    }
  },

  updateRevenueTransaction: async (id, payload) => {
    try {
      const res = await api.put(`/api/v1/revenue_transactions/${id}`, payload);
      console.log("✅ updateRevenueTransaction success:", res);
      return res;
    } catch (error) {
      console.error("❌ updateRevenueTransaction error:", error);
      throw error;
    }
  },

  deleteRevenueTransaction: async (id) => {
    try {
      const res = await api.delete(`/api/v1/revenue_transactions/${id}`);
      console.log("✅ deleteRevenueTransaction success:", res);
      return res;
    } catch (error) {
      console.error("❌ deleteRevenueTransaction error:", error);
      throw error;
    }
  },

  /* ============================
     REVENUE SUMMARIES
  ============================ */
  getRevenueSummaries: async () => {
  try {
    const res = await api.get("/api/v1/revenue_summaries");
    console.log("✅ getRevenueSummaries success:", res);
    return res || [];
  } catch (error) {
    console.error("❌ getRevenueSummaries error:", error);
    return [];
  }
},

  createRevenueSummary: async (payload) => {
    try {
      const res = await api.post("/api/v1/revenue_summaries", payload);
      console.log("✅ createRevenueSummary success:", res);
      return res;
    } catch (error) {
      console.error("❌ createRevenueSummary error:", error);
      throw error;
    }
  },

  updateRevenueSummary: async (id, payload) => {
    try {
      const res = await api.put(`/api/v1/revenue_summaries/${id}`, payload);
      console.log("✅ updateRevenueSummary success:", res);
      return res;
    } catch (error) {
      console.error("❌ updateRevenueSummary error:", error);
      throw error;
    }
  },

  deleteRevenueSummary: async (id) => {
    try {
      const res = await api.delete(`/api/v1/revenue_summaries/${id}`);
      console.log("✅ deleteRevenueSummary success:", res);
      return res;
    } catch (error) {
      console.error("❌ deleteRevenueSummary error:", error);
      throw error;
    }
  },

  /* ============================
     REVENUE TRENDS
  ============================ */
  getRevenueTrends: async () => {
  try {
    const res = await api.get("/api/v1/revenue_trends");
    console.log("✅ getRevenueTrends success:", res);
    return res || [];
  } catch (error) {
    console.error("❌ getRevenueTrends error:", error);
    return [];
  }
},

  createRevenueTrend: async (payload) => {
    try {
      const res = await api.post("/api/v1/revenue_trends", payload);
      console.log("✅ createRevenueTrend success:", res);
      return res;
    } catch (error) {
      console.error("❌ createRevenueTrend error:", error);
      throw error;
    }
  },

  updateRevenueTrend: async (id, payload) => {
    try {
      const res = await api.put(`/api/v1/revenue_trends/${id}`, payload);
      console.log("✅ updateRevenueTrend success:", res);
      return res;
    } catch (error) {
      console.error("❌ updateRevenueTrend error:", error);
      throw error;
    }
  },

  deleteRevenueTrend: async (id) => {
    try {
      const res = await api.delete(`/api/v1/revenue_trends/${id}`);
      console.log("✅ deleteRevenueTrend success:", res);
      return res;
    } catch (error) {
      console.error("❌ deleteRevenueTrend error:", error);
      throw error;
    }
  },

  /* ============================
     REVENUE BREAKDOWNS
  ============================ */
  getRevenueBreakdowns: async () => {
  try {
    const res = await api.get("/api/v1/revenue_breakdowns");
    console.log("✅ getRevenueBreakdowns success:", res);
    return res || [];
  } catch (error) {
    console.error("❌ getRevenueBreakdowns error:", error);
    return [];
  }
},

  createRevenueBreakdown: async (payload) => {
    try {
      const res = await api.post("/api/v1/revenue_breakdowns", payload);
      console.log("✅ createRevenueBreakdown success:", res);
      return res;
    } catch (error) {
      console.error("❌ createRevenueBreakdown error:", error);
      throw error;
    }
  },

  updateRevenueBreakdown: async (id, payload) => {
    try {
      const res = await api.put(`/api/v1/revenue_breakdowns/${id}`, payload);
      console.log("✅ updateRevenueBreakdown success:", res);
      return res;
    } catch (error) {
      console.error("❌ updateRevenueBreakdown error:", error);
      throw error;
    }
  },

  deleteRevenueBreakdown: async (id) => {
    try {
      const res = await api.delete(`/api/v1/revenue_breakdowns/${id}`);
      console.log("✅ deleteRevenueBreakdown success:", res);
      return res;
    } catch (error) {
      console.error("❌ deleteRevenueBreakdown error:", error);
      throw error;
    }
  },

  /* ============================
     SETTLEMENTS
  ============================ */
  getSettlements: async () => {
  try {
    const res = await api.get("/api/v1/settlements");
    console.log("✅ getSettlements success:", res);
    return res || [];
  } catch (error) {
    console.error("❌ getSettlements error:", error);
    return [];
  }
},

  createSettlement: async (payload) => {
    try {
      const res = await api.post("/api/v1/settlements", payload);
      console.log("✅ createSettlement success:", res);
      return res;
    } catch (error) {
      console.error("❌ createSettlement error:", error);
      throw error;
    }
  },

  updateSettlement: async (id, payload) => {
    try {
      const res = await api.put(`/api/v1/settlements/${id}`, payload);
      console.log("✅ updateSettlement success:", res);
      return res;
    } catch (error) {
      console.error("❌ updateSettlement error:", error);
      throw error;
    }
  },

  deleteSettlement: async (id) => {
    try {
      const res = await api.delete(`/api/v1/settlements/${id}`);
      console.log("✅ deleteSettlement success:", res);
      return res;
    } catch (error) {
      console.error("❌ deleteSettlement error:", error);
      throw error;
    }
  },
};

export default adminRevenueService;
