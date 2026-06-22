// src/services/merchantService.js
import api from "../utils/api";

const merchantService = {
  /**
   * 🏢 Create Business
   */
  createBusiness: async (businessData) => {
    try {
      const user = JSON.parse(
        localStorage.getItem("currentUser") ||
        localStorage.getItem("perkyyy_user") ||
        "{}"
      );

      const userId = user?.id;

      if (!userId) {
        throw new Error("User session expired");
      }

      const payload = {
        business: {
          user_id: userId,
          name: businessData.name,
          address: businessData.address,
          email: businessData.email,
          phone: businessData.phone,
          gstin: businessData.gstin,
          owner_name: businessData.owner_name,
          website: businessData.website,
          password: businessData.password,
          points_per_referral: businessData.points_per_referral,

          // ✅ ADD THESE
          time: businessData.time,
          description: businessData.description,
          categories: businessData.categories,
        },
      };

      console.log("📤 [merchantService] Sending Payload →", payload);

      const response = await api.post("/api/v1/businesses", payload);

      console.log("📥 [merchantService] API Response →", response);

      if (response?.business) {
        localStorage.setItem(
          "merchantBusiness",
          JSON.stringify(response.business)
        );
      }

      if (response?.token) {
        localStorage.setItem("merchantToken", response.token);
      }

      return response;

    } catch (error) {
      const message =
        error?.response?.error ||
        error?.response?.message ||
        error?.message ||
        "Business creation failed";

      throw new Error(message);
    }
  },


  /**
   * 📊 Fetch dashboard business stats
   */
  getBusinessStats: async () => {
    try {
      console.log("📡 [merchantService] Fetching business stats...");
      const response = await api.get("/api/v1/dashboard/business_stats");
      return response;
    } catch (error) {
      const message =
        error?.response?.error ||
        error?.response?.message ||
        error?.message ||
        "Failed to load business stats";
      throw new Error(message);
    }
  },


  // ✏️ Update Business
  updateBusiness: async (businessId, businessData) => {
    try {

      // ✅ backend expects DIRECT payload
      const payload = {
        name: businessData.name,
        address: businessData.address,
        email: businessData.email,
        phone: businessData.phone,
        gstin: businessData.gstin,
        owner_name: businessData.owner_name,
        website: businessData.website,
        password: businessData.password,
        points_per_referral: businessData.points_per_referral,
        time: businessData.time,
        description: businessData.description,
        categories: businessData.categories,
      };

      console.log("📤 [merchantService] Updating Business →", payload);

      const response = await api.patch(
        `/api/v1/businesses/${businessId}`,
        payload
      );

      console.log("✅ [merchantService] Update Response →", response);

      return response;

    } catch (error) {
      console.error("❌ Update Business Error:", error);

      throw new Error(
        error?.response?.message ||
        error?.message ||
        "Failed to update business"
      );
    }
  },

  /**
   * 🏬 Fetch all businesses for admin dashboard
   */
  getAllBusinesses: async () => {
    try {
      console.log("📡 [merchantService] Fetching all businesses...");
      const response = await api.get("/api/v1/dashboard/businesses");
      return response;
    } catch (error) {
      const message =
        error?.response?.error ||
        error?.response?.message ||
        error?.message ||
        "Failed to load businesses";
      throw new Error(message);
    }
  },

  getStoredBusiness: () => {
    try {
      const data = localStorage.getItem("merchantResponse");
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },
  getAllUsers: async () => {
    try {
      console.log("📡 [userService] Fetching all users...");
      const response = await api.get("/api/v1/dashboard/users");
      console.log("📥 [userService] API Response →", response);
      return response;
    } catch (error) {
      const message =
        error?.response?.error ||
        error?.response?.message ||
        error?.message ||
        "Failed to load users";
      throw new Error(message);
    }
  },

  /**
 * 👥 Member Summary
 */
  getMemberSummary: async (businessId) => {
    try {
      const res = await api.get(
        `/api/v1/members/member_summary?business_id=${businessId}`
      );
      return res;
    } catch (error) {
      throw new Error(
        error?.response?.message || "Failed to fetch member summary"
      );
    }
  },

  /**
   * 📈 Members Joined (with optional filters)
   */
  getMembersJoined: async ({ businessId, startDate, endDate }) => {
    try {
      let url = `/api/v1/members_joined_by_date?business_id=${businessId}`;

      if (startDate) url += `&start_date=${startDate}`;
      if (endDate) url += `&end_date=${endDate}`;

      const res = await api.get(url);
      return res;
    } catch (error) {
      throw new Error(
        error?.response?.message || "Failed to fetch members joined data"
      );
    }
  },

  /**
   * 👥 Business Joined Users (Table)
   */
  getBusinessJoinedUsers: async (businessId) => {
    try {
      const res = await api.get(
        `/api/v1/members/business_joined_users?business_id=${businessId}`
      );
      return res;
    } catch (error) {
      throw new Error(
        error?.response?.message || "Failed to fetch joined users"
      );
    }
  },

  /**
   * 🎟️ Business Stamp Cards
   */
  getBusinessStampCards: async (businessId) => {
    try {
      const res = await api.get(
        `/api/v1/members/business_stamp_cards?business_id=${businessId}`
      );
      return res;
    } catch (error) {
      throw new Error(
        error?.response?.message || "Failed to fetch stamp cards"
      );
    }
  },

  clearStoredBusiness: () => {
    localStorage.removeItem("merchantResponse");
    localStorage.removeItem("merchantBusiness");
    localStorage.removeItem("merchantToken");
    console.log("🧹 [merchantService] Cleared merchant data");
  },


};

export default merchantService;
