import api from "../utils/api";

const adminCouponService = {
  /* =========================
     1️⃣ GET ALL COUPONS
  ========================= */
  getAllCoupons: async () => {
    try {
      console.log("➡️ Coupons | Fetch ALL");

      const res = await api.get("/api/v1/coupons");

      console.log("✅ Coupons | Fetch ALL success", res);
      return res;
    } catch (error) {
      console.error("❌ Coupons | Fetch ALL failed", error);
      throw error;
    }
  },

  /* =========================
     2️⃣ GET FILTERED COUPONS
  ========================= */
  getFilteredCoupons: async ({ search, status }) => {
    try {
      const query = new URLSearchParams({ search, status }).toString();
      console.log("➡️ Coupons | Fetch FILTERED", { search, status });

      const res = await api.get(`/api/v1/coupons?${query}`);

      console.log("✅ Coupons | Fetch FILTERED success", res);
      return res;
    } catch (error) {
      console.error("❌ Coupons | Fetch FILTERED failed", error);
      throw error;
    }
  },

  /* =========================
     3️⃣ GET COUPON STATS
  ========================= */
  getCouponStats: async () => {
    try {
      console.log("➡️ Coupons | Fetch STATS");

      const res = await api.get("/api/v1/coupons/stats");

      console.log("✅ Coupons | Stats success", res);
      return res;
    } catch (error) {
      console.error("❌ Coupons | Stats failed", error);
      throw error;
    }
  },

  /* =========================
     4️⃣ GET COUPON TRENDS
  ========================= */
  getCouponTrends: async () => {
    try {
      console.log("➡️ Coupons | Fetch TRENDS");

      const res = await api.get("/api/v1/coupons/trends");

      console.log("✅ Coupons | Trends success", res);
      return res;
    } catch (error) {
      console.error("❌ Coupons | Trends failed", error);
      throw error;
    }
  },

  /* =========================
     5️⃣ GET PLATFORM DISTRIBUTION
  ========================= */
  getPlatformDistribution: async () => {
    try {
      console.log("➡️ Coupons | Fetch PLATFORM DISTRIBUTION");

      const res = await api.get("/api/v1/coupons/platform_distribution");

      console.log("✅ Coupons | Platform distribution success", res);
      return res;
    } catch (error) {
      console.error("❌ Coupons | Platform distribution failed", error);
      throw error;
    }
  },

  /* =========================
     6️⃣ CREATE COUPON
  ========================= */
  createCoupon: async (payload) => {
    try {
      console.log("➡️ Coupons | CREATE", payload);

      const res = await api.post("/api/v1/coupons", {
        coupon: payload,
      });

      console.log("✅ Coupons | Create success", res);
      return res;
    } catch (error) {
      console.error("❌ Coupons | Create failed", error);
      throw error;
    }
  },

  getCouponById: async (id) => {
  try {
    console.log(`➡️ Coupons | GET BY ID: ${id}`);

    const res = await api.get(`/api/v1/coupons/${id}`);

    console.log("✅ Coupons | Get by ID success", res);
    return res;
  } catch (error) {
    console.error("❌ Coupons | Get by ID failed", error);
    throw error;
  }
},

  updateCoupon: async (id, payload) => {
  try {
    console.log(`➡️ Coupons | UPDATE: ${id}`, payload);

    const res = await api.put(`/api/v1/coupons/${id}`, {
      coupon: payload,
    });

    console.log("✅ Coupons | Update success", res);
    return res;
  } catch (error) {
    console.error("❌ Coupons | Update failed", error);
    throw error;
  }
},
};

export default adminCouponService;
