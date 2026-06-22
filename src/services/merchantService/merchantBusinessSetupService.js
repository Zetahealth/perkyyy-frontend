import api from "../../utils/api";

/**
 * ==========================================
 * 🏢 MERCHANT BUSINESS SETUP SERVICE
 * ==========================================
 * Handles full merchant onboarding lifecycle
 */

const merchantBusinessSetupService = {


  // ==========================================
// 🌍 1️⃣5️⃣ GET - Countries
// ==========================================
getCountries: async () => {
  try {
    const res = await api.get("/api/v1/countries");
    console.log("🌍 Countries:", res);
    return res;
  } catch (err) {
    console.error("❌ [Countries] Failed:", err);
    throw err;
  }
},

// ==========================================
// 🌍 1️⃣6️⃣ GET - Countries with Timezones
// ==========================================
getCountriesWithTimezones: async () => {
  try {
    const res = await api.get("/api/v1/countries/countries_with_timezones");
    console.log("🌍 Countries + Timezones:", res);
    return res;
  } catch (err) {
    console.error("❌ [CountriesWithTimezones] Failed:", err);
    throw err;
  }
},

// ==========================================
// ⏰ 1️⃣7️⃣ GET - Timezones by Country
// ==========================================
getTimezonesByCountry: async (countryCode) => {
  try {
    const res = await api.get(`/api/v1/countries/${countryCode}/timezones`);
    console.log("⏰ Timezones:", res);
    return res;
  } catch (err) {
    console.error("❌ [Timezones] Failed:", err);
    throw err;
  }
},

  // ==========================================
  // 1️⃣ POST - Onboard Business
  // ==========================================
  onboardBusiness: async ({ business }) => {
    if (!business) {
      throw new Error("business payload is required");
    }

    console.log("📡 [Onboarding] Sending:", business);

    try {
      const res = await api.post(
        "/api/v1/businesses/onboarding",
        { business }
      );

      console.log("✅ [Onboarding] Success:", res);
      return res;
    } catch (err) {
      console.error("❌ [Onboarding] Failed:", err);
      throw err;
    }
  },

  // ==========================================
  // 2️⃣ GET - Business Details
  // ==========================================
  getBusinessDetails: async (businessId) => {
    if (!businessId) {
      throw new Error("businessId is required");
    }

    console.log("📡 [Business Details] Fetching:", businessId);

    try {
      const res = await api.get(
        `/api/v1/businesses/${businessId}`
      );

      console.log("✅ [Business Details] Success:", res);
      return res;
    } catch (err) {
      console.error("❌ [Business Details] Failed:", err);
      throw err;
    }
  },

  // ==========================================
  // 3️⃣ GET - Business Documents
  // ==========================================
  getBusinessDocuments: async (businessId) => {
    if (!businessId) {
      throw new Error("businessId is required");
    }

    console.log("📡 [Business Documents] Fetching:", businessId);

    try {
      const res = await api.get(
        `/api/v1/businesses/${businessId}/documents`
      );

      console.log("✅ [Business Documents] Success:", res);
      return res;
    } catch (err) {
      console.error("❌ [Business Documents] Failed:", err);
      throw err;
    }
  },

  // ==========================================
  // 4️⃣ POST - Upload Document
  // ==========================================
  uploadDocument: async (businessId, doc_type, file) => {
    if (!businessId || !doc_type || !file) {
      throw new Error("businessId, doc_type and file are required");
    }

    console.log("📡 [Upload Document]", { businessId, doc_type });

    const formData = new FormData();
    formData.append("doc_type", doc_type);
    formData.append("file", file);

    try {
      const res = await api.post(
        `/api/v1/businesses/${businessId}/upload_document`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("✅ [Upload Document] Success:", res);
      return res.data;
    } catch (err) {
      console.error("❌ [Upload Document] Failed:", err);
      throw err;
    }
  },

  // ==========================================
  // 5️⃣ POST - Start Verification
  // ==========================================
  startVerification: async (businessId) => {
    if (!businessId) {
      throw new Error("businessId is required");
    }

    console.log("📡 [Start Verification]", businessId);

    try {
      const res = await api.post(
        `/api/v1/businesses/${businessId}/start_verification`
      );

      console.log("✅ [Start Verification] Success:", res);
      return res.data;
    } catch (err) {
      console.error("❌ [Start Verification] Failed:", err);
      throw err;
    }
  },
  
  // ==========================================
  // 🏦 6️⃣ POST - Add Bank Account
  // ==========================================
  addBankAccount: async (businessId, bank_account) => {
    if (!businessId || !bank_account) {
      throw new Error("businessId and bank_account are required");
    }

    console.log("📡 [Add Bank Account]", { businessId, bank_account });

    try {
      const res = await api.post(
        `/api/v1/businesses/${businessId}/bank_account`,
        { bank_account }
      );

      console.log("✅ [Add Bank Account] Success:", res);
      return res;
    } catch (err) {
      console.error("❌ [Add Bank Account] Failed:", err);
      throw err;
    }
  },

  // ==========================================
  // 🏦 7️⃣ GET - Bank Account
  // ==========================================
  getBankAccount: async (businessId) => {
    if (!businessId) {
      throw new Error("businessId is required");
    }

    console.log("📡 [Get Bank Account]", businessId);

    try {
      const res = await api.get(
        `/api/v1/businesses/${businessId}/bank_account`
      );

      console.log("✅ [Get Bank Account] Success:", res);
      return res;
    } catch (err) {
      console.error("❌ [Get Bank Account] Failed:", err);
      throw err;
    }
  },

  // ==========================================
  // 📋 8️⃣ GET - Final Review
  // ==========================================
  getFinalReview: async (businessId) => {
    console.log("📡 [Final Review]", businessId);

    try {
      const res = await api.get(
        `/api/v1/businesses/${businessId}/final_review`
      );

      console.log("✅ [Final Review] Success:", res);
      return res;
    } catch (err) {
      console.error("❌ [Final Review] Failed:", err);
      throw err;
    }
  },

  // ==========================================
  // 🚀 9️⃣ POST - Submit For Verification
  // ==========================================
  submitForVerification: async (businessId) => {
    console.log("📡 [Submit For Verification]", businessId);

    try {
      const res = await api.post(
        `/api/v1/businesses/${businessId}/submit_for_verification`
      );

      console.log("✅ [Submit For Verification] Success:", res);
      return res;
    } catch (err) {
      console.error("❌ [Submit For Verification] Failed:", err);
      throw err;
    }
  },

  // ==========================================
  // 📊 🔟 GET - Business Progress
  // ==========================================
  getBusinessProgress: async (businessId) => {
    console.log("📡 [Business Progress]", businessId);

    try {
      const res = await api.get(
        `/api/v1/businesses/${businessId}/progress`
      );

      console.log("✅ [Business Progress] Success:", res);
      return res;
    } catch (err) {
      console.error("❌ [Business Progress] Failed:", err);
      throw err;
    }
  },

  // ==========================================
  // 🗑 1️⃣1️⃣ DELETE - Document
  // ==========================================
  deleteDocument: async (businessId, documentId) => {
    console.log("📡 [Delete Document]", { businessId, documentId });

    try {
      const res = await api.delete(
        `/api/v1/businesses/${businessId}/documents/${documentId}`
      );

      console.log("✅ [Delete Document] Success:", res);
      return res;
    } catch (err) {
      console.error("❌ [Delete Document] Failed:", err);
      throw err;
    }
  },

  // ==========================================
  // ✏️ 1️⃣2️⃣ PUT - Update Business Profile
  // ==========================================
  updateBusinessProfile: async (businessId, payload) => {
    console.log("📡 [Update Business Profile]", { businessId, payload });

    try {
      const res = await api.put(
        `/api/v1/businesses/${businessId}/update_profile`,
        payload
      );

      console.log("✅ [Update Business Profile] Success:", res);
      return res;
    } catch (err) {
      console.error("❌ [Update Business Profile] Failed:", err);
      throw err;
    }
  },

  // ==========================================
  // 🖼 1️⃣3️⃣ POST - Upload Logo
  // ==========================================
  uploadLogo: async (businessId, logoFile) => {
    if (!businessId || !logoFile) {
      throw new Error("businessId and logoFile are required");
    }

    console.log("📡 [Upload Logo]", businessId);

    const formData = new FormData();
    formData.append("logo", logoFile);

    try {
      const res = await api.post(
        `/api/v1/businesses/${businessId}/upload_logo`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("✅ [Upload Logo] Success:", res);
      return res.data;
    } catch (err) {
      console.error("❌ [Upload Logo] Failed:", err);
      throw err;
    }
  },

  // ==========================================
  // 👀 1️⃣4️⃣ GET - Profile Preview
  // ==========================================
  getProfilePreview: async (businessId) => {
    console.log("📡 [Profile Preview]", businessId);

    try {
      const res = await api.get(
        `/api/v1/businesses/${businessId}/profile_preview`
      );

      console.log("✅ [Profile Preview] Success:", res);
      return res;
    } catch (err) {
      console.error("❌ [Profile Preview] Failed:", err);
      throw err;
    }
  },

};

export default merchantBusinessSetupService;
