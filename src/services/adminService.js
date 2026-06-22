// src/services/adminService.js
import api from "../utils/api";

// -------------------------
// ADMIN USERS API SERVICE
// -------------------------
const adminService = {

  /**
   * 👥 Get all users
   * (Similar pattern to merchantService)
   */
  getAllUsers: async () => {
    try {
      console.log("📡 [adminService] Fetching all users...");

      // EXACT same structure as merchantService
      const response = await api.get("/users");

      console.log("📥 [adminService] API Response →", response);

      // your backend returns array directly, not { data: [] }
      if (Array.isArray(response)) {
        return response;
      }

      if (Array.isArray(response?.data)) {
        return response.data;
      }

      console.warn("⚠️ [adminService] Unexpected response format:", response);
      return [];

    } catch (error) {
      const message =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "Failed to load users";

      console.error("❌ [adminService] Error →", message);
      throw new Error(message);
    }
  },

  /**
 * activate user
 */
  activateUser: async (adminId, userId) => {
    try {

      const res = await api.put(   // ✅ FIXED (POST → PUT)
        `/api/v1/admin/activate_account/${userId}`,
        {
          user_id: adminId,
        }
      );

      return res;

    } catch (error) {
      console.error("❌ activateUser Error →", error);
      throw error;
    }
  },

  /**
   * 🚫 Deactivate user
   */
  deactivateUser: async (adminId, userId) => {
    try {

      const res = await api.post(
        `/api/v1/admin/deactivate_user/${userId}`, // user to deactivate
        {
          user_id: adminId, // admin performing action
        }
      );

      return res;

    } catch (error) {
      console.error("❌ deactivateUser Error →", error);
      throw error;
    }
  },


  getAllMerchants: async () => {
    try {
      const data = await api.get("/users"); // or correct backend route
      return Array.isArray(data) ? data.filter(m => m.role === "merchant") : [];
    } catch (err) {
      console.error("❌ Failed to fetch merchants:", err);
      throw err;
    }
  },

  getAllCashiers: async () => {
    try {
      const data = await api.get("/users"); // or /cashiers if backend has a dedicated route
      return Array.isArray(data) ? data.filter(u => u.role === "cashier") : [];
    } catch (err) {
      console.error("❌ Failed to fetch cashiers:", err);
      throw err;
    }
  },



  /**
   * 👤 Get user by ID
   */
  getUserById: async (id) => {
    try {
      console.log(`📡 [adminService] Fetching user ${id}...`);
      const response = await api.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw new Error("Failed to fetch user details");
    }
  },


  /**
   * ➕ Create user
   */
  createUser: async (body) => {
    try {
      const response = await api.post("/users", body);
      return response.data;
    } catch (error) {
      throw new Error("Failed to create user");
    }
  },


  /**
   * ✏️ Update user
   */
  updateUser: async (id, body) => {
    try {
      const response = await api.patch(`/users/${id}`, body);
      return response;
    } catch (error) {
      console.error("❌ updateUser Error →", error);
      throw new Error("Failed to update user");
    }
  },


  /**
   * 🗑 Delete user
   */
  deleteUser: async (id) => {
    try {
      const response = await api.delete(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw new Error("Failed to delete user");
    }
  },


  /* -----------------------------
      GET All Businesses (Business Stats)
      ----------------------------- */
  getAllBusinesses: async () => {
    try {
      const res = await api.get("/api/v1/dashboard/business_stats");

      // res is array of businesses
      return res;
    } catch (error) {
      console.error("❌ getAllBusinesses Error →", error);
      throw error;
    }
  },

  /* -----------------------------
     (Optional) CREATE Business
     ----------------------------- */
  createBusiness: async (payload) => {
    try {
      const res = await api.post("/api/v1/businesses", payload);
      return res;
    } catch (error) {
      console.error("❌ createBusiness Error →", error);
      throw error;
    }
  },

  /* -----------------------------
     (Optional) UPDATE Business
     ----------------------------- */
  updateBusiness: async (id, payload) => {
    try {
      const res = await api.put(`/api/v1/businesses/${id}`, payload);
      return res;
    } catch (error) {
      console.error("❌ updateBusiness Error →", error);
      throw error;
    }
  },

  /* -----------------------------
     (Optional) DELETE Business
     ----------------------------- */
  deleteBusiness: async (id) => {
    try {
      const res = await api.delete(`/api/v1/businesses/${id}`);
      return res;
    } catch (error) {
      console.error("❌ deleteBusiness Error →", error);
      throw error;
    }
  },

  createCashier: async (adminId, userBody) => {
    try {
      const res = await api.post("/api/v1/admin/create_user", {
        user_id: adminId,
        user: userBody,
      });

      // api.js ALWAYS returns parsed JSON:
      // { message: "...", user: {...} }

      if (res?.user) {
        return res.user; // <-- CORRECT
      }

      throw new Error("Invalid backend response structure");

    } catch (err) {
      throw new Error(err?.response?.data?.message || "Failed to create cashier");
    }
  },


};

export default adminService;
