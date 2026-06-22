import api from "../utils/api";

export const analyticsService = {
  /* ======================================================
     STAMP ANALYTICS
  ====================================================== */

  // 📊 Stamp Analytics Summary
  getSummary: async () => {
    try {
      return await api.get("/api/v1/stamp_analytics/summary");
    } catch (error) {
      throw new Error(
        error?.response?.data?.message ||
        "Failed to load stamp analytics summary"
      );
    }
  },

  // 📈 Stamp Chart Data
// ✅ FIXED
getChartData: async (business_id) => {
  try {
    const res = await api.get("/api/v1/stamp_analytics/chart_data", {
      params: { business_id }, // ✅ pass business_id
    });

    return res?.data || res;
  } catch (error) {
    throw new Error(
      error?.response?.data?.message ||
      "Failed to load stamp analytics chart data"
    );
  }
},

  // ⭐ Popular Stamp Templates
  getPopularTemplates: async () => {
    try {
      const res = await api.get("/api/v1/stamp_analytics/popular_templates");
      console.log("✅ getPopularTemplates:", res);
      return res;   // 🔥 FIX
    } catch (error) {
      throw new Error(
        error?.response?.data?.message ||
        "Failed to load popular stamp templates"
      );
    }
  },

  // 🏬 Stamp Redemption by Store
  getRedemptionByStore: async () => {
    try {
      return await api.get(
        "/api/v1/stamp_analytics/redemption_by_store"
      );
    } catch (error) {
      throw new Error(
        error?.response?.data?.message ||
        "Failed to load stamp redemption by store"
      );
    }
  },

  // ⬇️ Export Stamp Analytics CSV
  exportStampCSV: async () => {
    try {
      return await api.get(
        "/api/v1/stamp_analytics/export_csv",
        { responseType: "blob" }
      );
    } catch (error) {
      throw new Error(
        error?.response?.data?.message ||
        "Failed to export stamp analytics CSV"
      );
    }
  },

  /* ======================================================
     CAMPAIGN ANALYTICS
  ====================================================== */

  // 📊 Campaign Analytics Summary
  getCampaignSummary: async () => {
    try {
      return await api.get(
        "/api/v1/campaign_analytics/summary"
      );
    } catch (error) {
      throw new Error(
        error?.response?.data?.message ||
        "Failed to load campaign analytics summary"
      );
    }
  },

  // 📈 Campaign Chart Data
  getCampaignChartData: async () => {
    try {
      return await api.get(
        "/api/v1/campaign_analytics/chart_data"
      );
    } catch (error) {
      throw new Error(
        error?.response?.data?.message ||
        "Failed to load campaign chart data"
      );
    }
  },

  // 📋 Campaign Comparison
  getCampaignComparison: async () => {
    try {
      return await api.get(
        "/api/v1/campaign_analytics/comparison"
      );
    } catch (error) {
      throw new Error(
        error?.response?.data?.message ||
        "Failed to load campaign comparison data"
      );
    }
  },

  // 🔍 Campaign Filter
  filterCampaigns: async (campaignType) => {
    try {
      return await api.get(
        `/api/v1/campaign_analytics/filter?campaign_type=${encodeURIComponent(
          campaignType
        )}`
      );
    } catch (error) {
      throw new Error(
        error?.response?.data?.message ||
        "Failed to filter campaigns"
      );
    }
  },

  // ⬇️ Export Campaign Analytics CSV
  exportCampaignCSV: async () => {
    try {
      return await api.get(
        "/api/v1/campaign_analytics/export_csv",
        { responseType: "blob" }
      );
    } catch (error) {
      throw new Error(
        error?.response?.data?.message ||
        "Failed to export campaign analytics CSV"
      );
    }
  },
};
