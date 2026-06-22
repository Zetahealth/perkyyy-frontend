import api from "../utils/api";

const adminProfileService = {

  // ===============================
  // 1️⃣ GET ADMIN PROFILE
  // ===============================
  getAdminProfile: async (adminId) => {
    try {
      console.log("📡 [AdminProfile] Fetching profile for ID:", adminId);

      const res = await api.get(`/api/v1/admin_profile/${adminId}`);

      console.log("✅ [AdminProfile] Profile Response:", res);

      return res;
    } catch (error) {
      console.error("❌ [AdminProfile] Fetch Failed:", error);
      throw error;
    }
  },

  // ===============================
  // 2️⃣ UPDATE PROFILE
  // ===============================
  updateAdminProfile: async (adminId, payload) => {
    try {
      console.log("📤 [AdminProfile] Updating profile:", payload);

      const res = await api.put(
        `/api/v1/admin_profile/${adminId}`,
        payload
      );

      console.log("✅ [AdminProfile] Update Success:", res.data);

      return res.data;
    } catch (error) {
      console.error("❌ [AdminProfile] Update Failed:", error);
      throw error;
    }
  },

  // ===============================
  // 3️⃣ CHANGE PASSWORD
  // ===============================
  changePassword: async (adminId, payload) => {
    try {
      console.log("🔐 [AdminSecurity] Changing password:", payload);

      const res = await api.put(
        `/api/v1/admin_security/change_password/${adminId}`,
        payload
      );

      console.log("✅ [AdminSecurity] Password Updated:", res.data);

      return res;
    } catch (error) {
      console.error("❌ [AdminSecurity] Password Change Failed:", error);
      throw error;
    }
  },

  // ===============================
  // 4️⃣ TOGGLE 2FA
  // ===============================
  toggle2FA: async (adminId) => {
    try {
      console.log("🛡 [AdminSecurity] Toggling 2FA for:", adminId);

      const res = await api.put(
        `/api/v1/admin_security/toggle_2fa/${adminId}`
      );

      console.log("✅ [AdminSecurity] 2FA Toggled:", res.data);

      return res.data;
    } catch (error) {
      console.error("❌ [AdminSecurity] 2FA Toggle Failed:", error);
      throw error;
    }
  },
};

export default adminProfileService;