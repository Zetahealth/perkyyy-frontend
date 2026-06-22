import api from "../utils/api";

/**
 * 🎁 Program Rewards Service
 * Handles CRUD for program rewards
 */
const programRewardsService = {
  // 📄 GET all rewards
  getAllRewards: async () => {
    try {
      return await api.get("/api/v1/program_rewards");
    } catch (error) {
      throw new Error(
        error?.response?.data?.message || "Failed to load rewards"
      );
    }
  },

  // ➕ CREATE reward
  createReward: async (rewardData) => {
    try {
      return await api.post("/api/v1/program_rewards", {
        program_reward: rewardData,
      });
    } catch (error) {
      throw new Error(
        error?.response?.data?.message || "Failed to create reward"
      );
    }
  },

  // ✏️ UPDATE reward
  updateReward: async (id, rewardData) => {
    try {
      return await api.put(`/api/v1/program_rewards/${id}`, {
        program_reward: rewardData,
      });
    } catch (error) {
      throw new Error(
        error?.response?.data?.message || "Failed to update reward"
      );
    }
  },

  // 🗑️ DELETE reward
  deleteReward: async (id) => {
    try {
      return await api.delete(`/api/v1/program_rewards/${id}`);
    } catch (error) {
      throw new Error(
        error?.response?.data?.message || "Failed to delete reward"
      );
    }
  },

  // ===============================
// 📱 QR DISCOUNTS (CRUD)
// ===============================

// 📄 GET all QR discounts
getQrDiscounts: async () => {
  try {
    return await api.get("/api/v1/qr_discounts");
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || "Failed to load QR discounts"
    );
  }
},

// ➕ CREATE QR discount
createQrDiscount: async (data) => {
  try {
    return await api.post("/api/v1/qr_discounts", {
      qr_discount: {
        name: data.name,
        value: Number(data.value),
        discount_type: data.type, // Percentage | Fixed Amount
        minimum_purchase: Number(data.minPurchase),
        expiration_date: data.expiry,
      },
    });
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || "Failed to create QR discount"
    );
  }
},

// ✏️ UPDATE QR discount
updateQrDiscount: async (id, data) => {
  try {
    return await api.put(`/api/v1/qr_discounts/${id}`, {
      qr_discount: {
        name: data.name,
        value: Number(data.value),
        discount_type: data.type,
        minimum_purchase: Number(data.minPurchase),
        expiration_date: data.expiry,
      },
    });
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || "Failed to update QR discount"
    );
  }
},


// ===============================
// 🎯 SPECIAL PRICING
// ===============================

// 📄 GET all special pricings
getSpecialPricings: async () => {
  try {
    return await api.get("/api/v1/special_pricings");
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || "Failed to load special pricings"
    );
  }
},

// ➕ CREATE special pricing
createSpecialPricing: async (data) => {
  try {
    return await api.post("/api/v1/special_pricings", {
      special_pricing: {
        offer_type: data.offerType,
        apply_to: data.applyTo,
        value: Number(data.value),
        starts_at: data.startsAt,
        ends_at: data.endsAt,
        category_id: data.categoryId || null,
        product_ids: data.productIds || [],
      },
    });
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || "Failed to create special pricing"
    );
  }
},


// ===============================
// 🎯 REDEMPTION RULES
// ===============================
createRedemptionRule: async (payload) => {
  try {
    const res = await api.post(
      "/api/v1/redemption_rules",
      { redemption_rule: payload }
    );
    return res;
  } catch (error) {
    throw new Error(
      error?.response?.data?.message || "Failed to save redemption rules"
    );
  }
},
// 📥 Get Redemption Rules
getRedemptionRules: async () => {
  const res = await api.get("/api/v1/redemption_rules");
  return res;
},


};

export default programRewardsService;
