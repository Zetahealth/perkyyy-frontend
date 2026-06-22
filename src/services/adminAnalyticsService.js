import api from "../utils/api";

/**
 * ===============================
 * 📈 ADMIN ANALYTICS SERVICE
 * ===============================
 * Handles all Admin Dashboard & Analytics APIs
 */

const adminAnalyticsService = {
  /* ======================================================
     📌 SUMMARY
  ====================================================== */

  // GET - /api/v1/admin/analytics/summary
  getSummary: async () => {
    console.log("📡 [Analytics] getSummary");

    try {
      return await api.get("/api/v1/admin/analytics/summary");
    } catch (err) {
      console.error("❌ [Analytics] getSummary failed", err);
      throw err;
    }
  },

  /* ======================================================
     👥 USERS & MERCHANTS
  ====================================================== */

  // GET - /api/v1/admin/analytics/users_growth
  getUsersGrowth: async () => {
    console.log("📡 [Analytics] getUsersGrowth");

    try {
      return await api.get("/api/v1/admin/analytics/users_growth");
    } catch (err) {
      console.error("❌ [Analytics] getUsersGrowth failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/analytics/merchants_onboarding
  getMerchantsOnboarding: async () => {
    console.log("📡 [Analytics] getMerchantsOnboarding");

    try {
      return await api.get("/api/v1/admin/analytics/merchants_onboarding");
    } catch (err) {
      console.error("❌ [Analytics] getMerchantsOnboarding failed", err);
      throw err;
    }
  },

  /* ======================================================
     💰 REVENUE & POINTS
  ====================================================== */

  // GET - /api/v1/admin/analytics/revenue_trend
  getRevenueTrend: async () => {
    console.log("📡 [Analytics] getRevenueTrend");

    try {
      return await api.get("/api/v1/admin/analytics/revenue_trend");
    } catch (err) {
      console.error("❌ [Analytics] getRevenueTrend failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/analytics/points_comparison
  getPointsComparison: async () => {
    console.log("📡 [Analytics] getPointsComparison");

    try {
      return await api.get("/api/v1/admin/analytics/points_comparison");
    } catch (err) {
      console.error("❌ [Analytics] getPointsComparison failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/analytics/revenue_heatmap
  getRevenueHeatmap: async () => {
    console.log("📡 [Analytics] getRevenueHeatmap");

    try {
      return await api.get("/api/v1/admin/analytics/revenue_heatmap");
    } catch (err) {
      console.error("❌ [Analytics] getRevenueHeatmap failed", err);
      throw err;
    }
  },

  /* ======================================================
     💳 PAYMENTS
  ====================================================== */

  // GET - /api/v1/admin/analytics/payment_methods
  getPaymentMethods: async () => {
    console.log("📡 [Analytics] getPaymentMethods");

    try {
      return await api.get("/api/v1/admin/analytics/payment_methods");
    } catch (err) {
      console.error("❌ [Analytics] getPaymentMethods failed", err);
      throw err;
    }
  },

  /* ======================================================
     🏆 LEADERBOARDS
  ====================================================== */

  // GET - /api/v1/admin/analytics/top_merchants
  getTopMerchants: async () => {
    console.log("📡 [Analytics] getTopMerchants");

    try {
      return await api.get("/api/v1/admin/analytics/top_merchants");
    } catch (err) {
      console.error("❌ [Analytics] getTopMerchants failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/analytics/top_users
  getTopUsers: async () => {
    console.log("📡 [Analytics] getTopUsers");

    try {
      return await api.get("/api/v1/admin/analytics/top_users");
    } catch (err) {
      console.error("❌ [Analytics] getTopUsers failed", err);
      throw err;
    }
  },

  /* ======================================================
     🔄 RECENT ACTIVITY
  ====================================================== */

  // GET - /api/v1/admin/analytics/recent_redemptions
  getRecentRedemptions: async () => {
    console.log("📡 [Analytics] getRecentRedemptions");

    try {
      return await api.get("/api/v1/admin/analytics/recent_redemptions");
    } catch (err) {
      console.error("❌ [Analytics] getRecentRedemptions failed", err);
      throw err;
    }
  },
};

export default adminAnalyticsService;
