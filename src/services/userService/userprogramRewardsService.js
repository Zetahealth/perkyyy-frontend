import api from "../../utils/api";

/**
 * ===============================
 * 🎁 PROGRAM REWARDS SERVICE
 * ===============================
 * Handles Rewards listing, search, featured,
 * recommendations, redeemed rewards & redemption
 */
const getCurrentUserId = () => {
  try {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    return user?.id;
  } catch {
    return null;
  }
};

const programRewardsService = {
  /* ======================================================
     📋 ALL REWARDS
  ====================================================== */

  // GET - /api/v1/program_rewards
  getAllRewards: async (params = {}) => {
    try {
      const userId = getCurrentUserId();

      console.log("📡 [Rewards] Fetching all rewards", {
        ...params,
        user_id: userId,
      });

      const res = await api.get("/api/v1/program_rewards", {
        params: {
          ...params,
          user_id: userId,
        },
      });

      console.log("✅ [Rewards] getAllRewards success", res);
      return res;
    } catch (err) {
      console.error("❌ [Rewards] getAllRewards failed", err);
      throw err;
    }
  },

  /* ======================================================
     🔍 REWARD DETAILS
  ====================================================== */

  // GET - /api/v1/program_rewards/:id
  getRewardById: async (id) => {
    if (!id) throw new Error("Reward ID is required");

    try {
      console.log("📡 [Rewards] Fetching reward by ID", id);
      const res = await api.get(`/api/v1/program_rewards/${id}`);
      console.log("✅ [Rewards] getRewardById success", res);
      return res;
    } catch (err) {
      console.error("❌ [Rewards] getRewardById failed", err);
      throw err;
    }
  },

  /* ======================================================
     ⭐ FEATURED / POPULAR
  ====================================================== */

  // GET - /api/v1/program_rewards/featured?filter=popular
  getFeaturedRewards: async ({ filter = "popular" } = {}) => {
    try {
      console.log("📡 [Rewards] Fetching featured rewards", filter);
      const res = await api.get("/api/v1/program_rewards/featured", {
        params: { filter },
      });
      console.log("✅ [Rewards] getFeaturedRewards success", res);
      return res;
    } catch (err) {
      console.error("❌ [Rewards] getFeaturedRewards failed", err);
      throw err;
    }
  },

  /* ======================================================
     🔎 SEARCH
  ====================================================== */

  // GET - /api/v1/program_rewards/search
  getSearchRewards: async (params = {}) => {
    try {
      console.log("📡 [Rewards] Searching rewards", params);
      const res = await api.get("/api/v1/program_rewards/search", {
        params,
      });
      console.log("✅ [Rewards] getSearchRewards success", res);
      return res;
    } catch (err) {
      console.error("❌ [Rewards] getSearchRewards failed", err);
      throw err;
    }
  },

  /* ======================================================
     🎯 TOP FOR YOU (PERSONALIZED)
  ====================================================== */

  // GET - /api/v1/program_rewards/top_for_you
 getTopForYouRewards: async () => {
  const user_id = getCurrentUserId();
  if (!user_id) return { data: { rewards: [] } };

  return api.get("/api/v1/program_rewards/top_for_you", {
    params: { user_id },
  });
},


  /* ======================================================
     ✅ REDEEMED REWARDS
  ====================================================== */

  // GET - /api/v1/program_rewards/redeemed
  getRedeemedRewards: async () => {
  const user_id = getCurrentUserId();
  if (!user_id) throw new Error("user_id missing");

  return api.get("/api/v1/program_rewards/redeemed", {
    params: { user_id },
  });
},

  /* ======================================================
     🔄 REDEEM REWARD
  ====================================================== */

  // POST - /api/v1/program_rewards/:id/redeem?user_id=23
  redeemReward: async ({ reward_id, user_id }) => {
    if (!reward_id || !user_id) {
      throw new Error("reward_id and user_id are required");
    }

    try {
      console.log("📡 [Rewards] Redeeming reward", {
        reward_id,
        user_id,
      });

      const res = await api.post(
        `/api/v1/program_rewards/${reward_id}/redeem`,
        null,
        {
          params: { user_id },
        }
      );

      console.log("✅ [Rewards] redeemReward success", res);
      return res;
    } catch (err) {
      console.error("❌ [Rewards] redeemReward failed", err);
      throw err;
    }
  },
};

export default programRewardsService;
