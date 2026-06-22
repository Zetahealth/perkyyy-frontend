// src/services/CashierManageService.js
import api from "../../utils/api";

const CashierManageService = {

  // ✅ Get Cashiers by Business ID
  getCashiersByBusiness: async (business_id) => {
    try {
      console.log("📡 Fetching cashiers for business:", business_id);

      const res = await api.get("/api/v1/cashiers/business_cashiers", {
        params: { business_id }
      });

      console.log("✅ Cashiers API Response:", res);
      return res;

    } catch (error) {
      console.error("❌ Error fetching cashiers:", error);
      throw error?.response?.data?.message || "Failed to fetch cashiers";
    }
  },

  // ✅ Get Cashier Summary
  getCashierSummary: async (business_id) => {
    try {
      const res = await api.get("/api/v1/cashiers/summary", {
        params: { business_id },
      });

      console.log("📊 Cashier Summary:", res);
      return res;

    } catch (error) {
      console.error("❌ Error fetching cashier summary:", error);
      throw error?.response?.data?.message || "Failed to fetch summary";
    }
  },

  // ✅ Leaderboard
  getLeaderboard: async (business_id) => {
    try {
      const res = await api.get("/api/v1/cashiers/leaderboard", {
        params: { business_id },
      });

      console.log("🏆 Leaderboard:", res);
      return res;

    } catch (error) {
      console.error("❌ Error fetching leaderboard:", error);
      throw error?.response?.data?.message || "Failed to fetch leaderboard";
    }
  },

  // ✅ Recent Activities
  getRecentActivities: async (business_id) => {
    try {
      const res = await api.get("/api/v1/cashiers/recent_activities", {
        params: { business_id },
      });

      console.log("📜 Recent Activities:", res);
      return res;

    } catch (error) {
      console.error("❌ Error fetching activities:", error);
      throw error?.response?.data?.message || "Failed to fetch activities";
    }
  },

  // ✅ Fraud Alerts
  getFraudAlerts: async (business_id) => {
    try {
      const res = await api.get("/api/v1/cashiers/fraud_alert", {
        params: { business_id },
      });

      console.log("🚨 Fraud Alerts:", res);
      return res;

    } catch (error) {
      console.error("❌ Error fetching fraud alerts:", error);
      throw error?.response?.data?.message || "Failed to fetch fraud alerts";
    }
  },

  // ✅ Peak Hours
  getPeakHours: async (business_id) => {
    try {
      const res = await api.get("/api/v1/cashiers/peak_hours", {
        params: { business_id },
      });

      console.log("⏰ Peak Hours:", res);
      return res;

    } catch (error) {
      console.error("❌ Error fetching peak hours:", error);
      throw error?.response?.data?.message || "Failed to fetch peak hours";
    }
  },

  // ✅ Redeem Trend
  getRedeemTrend: async (business_id) => {
    try {
      const res = await api.get("/api/v1/cashiers/redeem_trend", {
        params: { business_id },
      });

      console.log("📈 Redeem Trend:", res);
      return res;

    } catch (error) {
      console.error("❌ Error fetching redeem trend:", error);
      throw error?.response?.data?.message || "Failed to fetch redeem trend";
    }
  },

  // ✅ Cashier Points / Performance
  getCashierPoints: async (business_id) => {
    try {
      const res = await api.get("/api/v1/cashiers/cashier_points", {
        params: { business_id },
      });

      console.log("🎯 Cashier Points:", res);
      return res;

    } catch (error) {
      console.error("❌ Error fetching cashier points:", error);
      throw error?.response?.data?.message || "Failed to fetch cashier points";
    }
  },

};

export default CashierManageService;