import api from "../../utils/api";

/**
 * ==========================================
 * 👤 USER PROFILE SERVICE
 * ==========================================
 * Handles profile, password, 2FA and account deletion
 */

const UserProfileService = {

  // ==========================================
  // 1️⃣ GET - My Profile
  // ==========================================
  getMyProfile: async (userId) => {
    try {
      console.log("📡 Fetching user profile:", userId);

      const response = await api.get(`/my_profile/${userId}`);

      console.log("✅ Profile fetched:", response.data);
      return response.data;

    } catch (error) {
      console.error("❌ Error fetching profile:", error);
      throw error;
    }
  },

  // ==========================================
  // 2️⃣ PATCH - Change Password
  // ==========================================
  changePassword: async (userId, payload) => {
    try {
      console.log("📡 Changing password:", payload);

      const response = await api.patch(`/change_password/${userId}`, payload);

      console.log("✅ Password changed:", response.data);
      return response.data;

    } catch (error) {
      console.error("❌ Change password error:", error);
      throw error;
    }
  },

  // ==========================================
  // 3️⃣ DELETE - Delete Account
  // ==========================================
  deleteAccount: async (userId) => {
    try {
      console.log("📡 Deleting account:", userId);

      const response = await api.delete(`/delete_account/${userId}`);

      console.log("✅ Account deleted:", response.data);
      return response.data;

    } catch (error) {
      console.error("❌ Delete account error:", error);
      throw error;
    }
  },

  // ==========================================
  // 4️⃣ POST - Send 2FA OTP
  // ==========================================
  send2FAOtp: async (userId) => {
    try {
      console.log("📡 Sending 2FA OTP:", userId);

      const response = await api.post(`/send_2fa_otp/${userId}`);

      console.log("✅ OTP sent:", response.data);
      return response.data;

    } catch (error) {
      console.error("❌ OTP send error:", error);
      throw error;
    }
  },

  // ==========================================
  // 5️⃣ POST - Verify 2FA OTP
  // ==========================================
  verify2FAOtp: async (userId, payload) => {
    try {
      console.log("📡 Verifying OTP:", payload);

      const response = await api.post(`/verify_2fa_otp/${userId}`, payload);

      console.log("✅ OTP verified:", response.data);
      return response.data;

    } catch (error) {
      console.error("❌ OTP verification error:", error);
      throw error;
    }
  },
   // ===============================
    // GET RECENT LOGIN ACTIVITY
    // ===============================
    getRecentLoginActivity: async (userId) => {
        try {

            console.log("📡 Fetching recent login activity for user:", userId);

            const response = await api.get(`/recent_login_activity/${userId}`);

            console.log("✅ Recent login activity:", response);

            return response;

        } catch (error) {

            console.error("❌ Failed to fetch login activity:", error);

            throw error;
        }
    }


};

export default UserProfileService;