import api from "../../utils/api";

/**
 * ===============================
 * 🧾 CASHIER REWARD SERVICE
 * ===============================
 * Handles scan profile, add points,
 * reward history & redeem reward
 */

const cashierRewardService = {
  /* ======================================================
     🔍 SCAN USER PROFILE
  ====================================================== */

  // GET - /users/:user_id/scan_profile
  scanUserProfile: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required for scanUserProfile");
    }

    try {
      console.log("📡 [Scan Profile] Fetching user profile", { user_id });

      const res = await api.get(`/users/${user_id}/scan_profile`);

      console.log("✅ [Scan Profile] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [Scan Profile] Failed", err);
      throw err;
    }
  },

  /* ======================================================
     ➕ ADD REWARD POINTS
  ====================================================== */

  // POST - /api/v1/rewards/add
  addRewardPoints: async ({ user_id, business_id, points }) => {
    if (!user_id || !business_id || !points) {
      throw new Error("user_id, business_id and points are required");
    }

    try {
      console.log("📡 [Add Points] Adding reward points", {
        user_id,
        business_id,
        points,
      });

      const res = await api.post("/api/v1/rewards/add", {
        user_id,
        business_id,
        points,
      });

      console.log("✅ [Add Points] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [Add Points] Failed", err);
      throw err;
    }
  },

  /* ======================================================
     📜 USER REWARD HISTORY
  ====================================================== */

  // GET - /users/:user_id/reward_history
  getUserRewardHistory: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required for reward history");
    }

    try {
      console.log("📡 [Reward History] Fetching history", { user_id });

      const res = await api.get(`/users/${user_id}/reward_history`);

      console.log("✅ [Reward History] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [Reward History] Failed", err);
      throw err;
    }
  },

  /* ======================================================
   📋 STAMP CONDITIONS
====================================================== */

  // GET - /api/v1/stamps/:stamp_id/show_conditions
  getStampConditions: async (stamp_id) => {

    if (!stamp_id) {
      throw new Error(
        "stamp_id is required for getStampConditions"
      );
    }

    try {

      console.log(
        "📡 [Stamp Conditions] Fetching conditions",
        { stamp_id }
      );

      const res = await api.get(
        `/api/v1/stamps/${stamp_id}/show_conditions`
      );

      console.log(
        "✅ [Stamp Conditions] Success",
        res
      );

      return res;

    } catch (err) {

      console.error(
        "❌ [Stamp Conditions] Failed",
        err
      );

      throw err;
    }
  },
  /* ======================================================
     ⭐ COLLECT STAMP (NEW API)
  ====================================================== */

  // POST - /api/v1/cashier_transactions/collect_stamp
  /* ======================================================
     ⭐ COLLECT STAMP (UPDATED)
  ====================================================== */

  collectStamp: async ({ user_id, business_id, cashier_id, stamp_id, point }) => {
    if (!user_id || !business_id || !cashier_id || !stamp_id || !point) {
      throw new Error("user_id, business_id, cashier_id, stamp_id, point are required");
    }

    try {
      console.log("📡 [Collect Stamp] Sending request", {
        user_id,
        business_id,
        cashier_id,
        stamp_id,
        point,
      });

      const res = await api.post(
        "/api/v1/cashier_transactions/collect_stamp",
        {
          user_id,
          business_id,
          cashier_id,
          stamp_id,
          point,
        }
      );

      console.log("✅ [Collect Stamp] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [Collect Stamp] Failed", err);
      throw err;
    }
  },

  /* ======================================================
       🎁 REDEEM STAMP / REWARD (NEW API)
    ====================================================== */

  // POST - /api/v1/cashier_transactions/redeem
  /* ======================================================
     🎁 REDEEM STAMP (UPDATED)
  ====================================================== */

  redeemStamp: async ({ user_id, business_id, cashier_id, stamp_id }) => {
    if (!user_id || !business_id || !cashier_id || !stamp_id) {
      throw new Error("user_id, business_id, cashier_id, stamp_id are required");
    }

    try {
      console.log("📡 [Redeem Stamp] Sending request", {
        user_id,
        business_id,
        cashier_id,
        stamp_id,
      });

      const res = await api.post(
        "/api/v1/cashier_transactions/redeem",
        {
          user_id,
          business_id,
          cashier_id,
          stamp_id,
        }
      );

      console.log("✅ [Redeem Stamp] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [Redeem Stamp] Failed", err);
      throw err;
    }
  },

  /* ======================================================
     🎁 REDEEM REWARD
  ====================================================== */

  // POST - /api/v1/rewards/redeem
  redeemReward: async ({ user_id, business_id, reward_id, cashier_id }) => {
    if (!user_id || !business_id || !reward_id || !cashier_id) {
      throw new Error("All redeem fields are required");
    }

    try {
      console.log("📡 [Redeem Reward] Redeeming reward", {
        user_id,
        business_id,
        reward_id,
        cashier_id,
      });

      const res = await api.post("/api/v1/rewards/redeem", {
        user_id,
        business_id,
        reward_id,
        cashier_id,
      });

      console.log("✅ [Redeem Reward] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [Redeem Reward] Failed", err);
      throw err;
    }
  },
};

export default cashierRewardService;
