// src/services/discoverMerchantService.js
import api from "../../utils/api";

/**
 * ==============================
 * DISCOVER MERCHANT SERVICE
 * ==============================
 * Handles Discover, Explore & Merchant Discovery APIs
 */

const discoverMerchantService = {

  /* ==========================
     🆕 GET ALL BUSINESSES (DISCOVER)
     GET /api/v1/businesses/discover
  ========================== */
getAllBusinesses: async (userId) => {
  try {
    const data = await api.get(
      `/api/v1/businesses/discover?user_id=${userId}`
    );

    console.log(
      "✅ getAllBusinesses success:",
      data
    );

    return data ?? [];
  } catch (error) {
    console.error(
      "❌ getAllBusinesses error:",
      error
    );
    return [];
  }
},

  /* ==========================
     🆕 GET BUSINESSES BY CATEGORY
     GET /api/v1/businesses/discover?category=Retail
  ========================== */
  getBusinessesByCategory: async (category) => {
    try {
      const data = await api.get("/api/v1/businesses/discover", {
        params: { category },
      });
      console.log("✅ getBusinessesByCategory success:", data);
      return data ?? [];
    } catch (error) {
      console.error("❌ getBusinessesByCategory error:", error);
      return [];
    }
  },

  /* ==========================
     🆕 GET BUSINESS PUBLIC PROFILE
     GET /api/v1/businesses/:id/public_profile
  ========================== */
  getBusinessPublicProfile: async (businessId) => {
    try {
      const data = await api.get(
        `/api/v1/businesses/${businessId}/public_profile`
      );
      console.log("✅ getBusinessPublicProfile success:", data);
      return data ?? {};
    } catch (error) {
      console.error("❌ getBusinessPublicProfile error:", error);
      return {};
    }
  },

  /* ==========================
     DISCOVER HOME
  ========================== */
  getDiscover: async () => {
    try {
      const data = await api.get("/api/v1/discover");
      console.log("✅ getDiscover success:", data);
      return data ?? {};
    } catch (error) {
      console.error("❌ getDiscover error:", error);
      return {};
    }
  },

  /* ==========================
     FEATURED CATEGORIES
  ========================== */
  getFeaturedCategories: async () => {
    try {
      const data = await api.get("/api/v1/discover/featured_categories");
      console.log("✅ getFeaturedCategories success:", data);
      return data ?? [];
    } catch (error) {
      console.error("❌ getFeaturedCategories error:", error);
      return [];
    }
  },

  /* ==========================
     TRENDING MERCHANTS
  ========================== */
  getTrendingMerchants: async () => {
    try {
      const data = await api.get("/api/v1/discover/trending_merchants");
      console.log("✅ getTrendingMerchants success:", data);
      return data ?? [];
    } catch (error) {
      console.error("❌ getTrendingMerchants error:", error);
      return [];
    }
  },

  /* ==========================
   ❤️ BUSINESS STATUS (LIKE + FOLLOW)
========================== */
  getBusinessStatus: async (user_id, business_id) => {
    try {
      const data = await api.get(
        `/api/v1/business_status?user_id=${user_id}&business_id=${business_id}`
      );
      return data ?? {};
    } catch (error) {
      console.error("❌ getBusinessStatus error:", error);
      return {};
    }
  },

  followBusiness: async ({ user_id, business_id }) => {
    try {
      const data = await api.post("/api/v1/follow_business", {
        user_id,
        business_id,
      });
      return data;
    } catch (error) {
      console.error("❌ followBusiness error:", error);
      throw error;
    }
  },

  unfollowBusiness: async ({ user_id, business_id }) => {
    try {
      console.log("🚀 [UNFOLLOW - DELETE]");
      console.log("Payload:", { user_id, business_id });

      const response = await api.delete("/api/v1/unfollow_business", {
        user_id,
        business_id,
      });

      console.log("✅ UNFOLLOW SUCCESS:", response);
      return response;
    } catch (error) {
      console.error("❌ UNFOLLOW ERROR:", error?.response?.data || error);
      throw error;
    }
  },

  likeBusiness: async ({ user_id, business_id }) => {
    try {
      const data = await api.post("/api/v1/like_business", {
        user_id,
        business_id,
      });
      return data;
    } catch (error) {
      console.error("❌ likeBusiness error:", error);
      throw error;
    }
  },

  unlikeBusiness: async ({ user_id, business_id }) => {
    try {
      console.log("🚀 [UNLIKE - DELETE]");
      console.log("Payload:", { user_id, business_id });

      const response = await api.delete("/api/v1/unlike_business", {
        user_id,
        business_id,
      });

      console.log("✅ UNLIKE SUCCESS:", response);
      return response;
    } catch (error) {
      console.error("❌ UNLIKE ERROR:", error?.response?.data || error);
      throw error;
    }
  },


  /* ==========================
     NEARBY MERCHANTS
  ========================== */
  getNearbyMerchants: async (lat, lng) => {
    try {
      const data = await api.get(
        `/api/v1/discover/nearby_merchants?lat=${lat}&lng=${lng}`
      );
      console.log("✅ getNearbyMerchants success:", data);
      return data ?? [];
    } catch (error) {
      console.error("❌ getNearbyMerchants error:", error);
      return [];
    }
  },

  /* ==========================
     TOP REWARDS
  ========================== */
  getTopRewards: async () => {
    try {
      const data = await api.get("/api/v1/discover/top_rewards");
      console.log("✅ getTopRewards success:", data);
      return data ?? [];
    } catch (error) {
      console.error("❌ getTopRewards error:", error);
      return [];
    }
  },

  /* ==========================
     MERCHANT DETAIL
  ========================== */
  getMerchantDetail: async (merchantId) => {
    try {
      const data = await api.get(
        `/api/v1/discover/merchant_detail/${merchantId}`
      );
      console.log("✅ getMerchantDetail success:", data);
      return data ?? {};
    } catch (error) {
      console.error("❌ getMerchantDetail error:", error);
      return {};
    }
  },

  /* ==========================
     SUBMIT REVIEW
  ========================== */
  submitReview: async ({ user_id, merchant_id, rating, comment }) => {
    try {
      const data = await api.post("/api/v1/discover/review", {
        user_id,
        merchant_id,
        rating,
        comment,
      });
      console.log("✅ submitReview success:", data);
      return data;
    } catch (error) {
      console.error("❌ submitReview error:", error);
      throw error;
    }
  },

  /* ==========================
     SUBSCRIBE MERCHANT
  ========================== */
  subscribeMerchant: async ({ user_id, merchant_id }) => {
    try {
      const data = await api.post("/api/v1/discover/subscribe", {
        user_id,
        merchant_id,
      });
      console.log("✅ subscribeMerchant success:", data);
      return data;
    } catch (error) {
      console.error("❌ subscribeMerchant error:", error);
      throw error;
    }
  },
};

export default discoverMerchantService;