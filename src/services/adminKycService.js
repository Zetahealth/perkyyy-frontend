import api from "../utils/api";

const adminKycService = {
  // 📊 Dashboard summary
  getDashboardStats: async () => {
    try {
      // console.log("📊 KYC | Fetching dashboard stats");
      const res = await api.get("/api/v1/kyc_reviews/dashboard_stats");

      const normalized = {
        total: res.total_kyc_requests,
        pending: res.pending_verification,
        approved: res.approved_merchants,
        rejected: res.rejected_or_more_info,
        more_info: 0,
      };

       console.log("✅ KYC | Dashboard stats success", normalized);
      return normalized;
    } catch (error) {
      console.error("❌ KYC | Dashboard stats failed", error);
      throw error;
    }
  },

  // 🥧 Status distribution
  getStatusDistribution: async () => {
    try {
      // console.log("🥧 KYC | Fetching status distribution");
      const res = await api.get("/api/v1/kyc_reviews/status_distribution");

      const normalized = Object.entries(res.distribution).map(
        ([status, count]) => ({ status, count })
      );

      console.log("✅ KYC | Status distribution success", normalized);
      return normalized;
    } catch (error) {
      console.error("❌ KYC | Status distribution failed", error);
      throw error;
    }
  },

  // 📊 Risk breakdown
  getRiskBreakdown: async () => {
    try {
      // console.log("📊 KYC | Fetching risk breakdown");
      const res = await api.get("/api/v1/kyc_reviews/risk_breakdown");

      const normalized = Object.entries(res.risk_levels).map(
        ([level, count]) => ({ level, count })
      );

      console.log("✅ KYC | Risk breakdown success", normalized);
      return normalized;
    } catch (error) {
      console.error("❌ KYC | Risk breakdown failed", error);
      throw error;
    }
  },

  // 📈 Submissions timeline
  getSubmissionsOverTime: async () => {
    try {
      // console.log("📈 KYC | Fetching submissions over time");
      const res = await api.get("/api/v1/kyc_reviews/submissions_over_time");

      const normalized = Object.entries(res.submissions).map(
        ([date, count]) => ({ date, count })
      );

      console.log("✅ KYC | Submissions timeline success", normalized);
      return normalized;
    } catch (error) {
      console.error("❌ KYC | Submissions timeline failed", error);
      throw error;
    }
  },

  // ⏱ Pending aging
  getPendingAging: async () => {
    try {
      // console.log("⏱ KYC | Fetching pending aging");
      const res = await api.get("/api/v1/kyc_reviews/pending_aging");

      const normalized = {
        "0–24h": res["0_24h"],
        "24–48h": res["24_48h"],
        ">48h": res["48h_plus"],
      };

      console.log("✅ KYC | Pending aging success", normalized);
      return normalized;
    } catch (error) {
      console.error("❌ KYC | Pending aging failed", error);
      throw error;
    }
  },

  // 📋 KYC list
  getKycList: async (params) => {
    try {
      // console.log("📋 KYC | Fetching KYC list", params);
      const res = await api.get("/api/v1/kyc_reviews", { params });
      console.log("✅ KYC | KYC list success", res);
      return res; // { data, meta }
    } catch (error) {
      console.error("❌ KYC | KYC list failed", error);
      throw error;
    }
  },

  // 🔍 Single KYC review
  getKycReview: async (id) => {
    try {
      // console.log(`🔍 KYC | Fetching review ID: ${id}`);
      const res = await api.get(`/api/v1/kyc_reviews/${id}`);
      console.log("✅ KYC | Review fetch success", res);
      return res;
    } catch (error) {
      console.error(`❌ KYC | Fetch review failed (ID: ${id})`, error);
      throw error;
    }
  },

  // 📎 Documents
  getKycDocuments: async (id) => {
    try {
      // console.log(`📎 KYC | Fetching documents for review ID: ${id}`);
      const res = await api.get(`/api/v1/kyc_reviews/${id}/documents`);
      console.log("✅ KYC | Documents fetch success", res.data);
      return res.data;
    } catch (error) {
      console.error(`❌ KYC | Fetch documents failed (ID: ${id})`, error);
      throw error;
    }
  },

  // ⬆️ Upload document
  uploadKycDocument: async (id, formData) => {
    try {
      // console.log(`⬆️ KYC | Uploading document for review ID: ${id}`);
      const res = await api.post(
        `/api/v1/kyc_reviews/${id}/documents`,
        formData
      );
      console.log("✅ KYC | Upload document success", res.data);
      return res.data;
    } catch (error) {
      console.error(`❌ KYC | Upload document failed (ID: ${id})`, error);
      throw error;
    }
  },

  // ✅ Approve
  approveKyc: async (id, payload) => {
    try {
      console.log(`✅ KYC | Approving review ID: ${id}`, payload);
      const res = await api.patch(
        `/api/v1/kyc_reviews/${id}/approve`,
        payload
      );
      console.log("🎉 KYC | Approve success", res.data);
      return res.data;
    } catch (error) {
      console.error(`❌ KYC | Approve failed (ID: ${id})`, error);
      throw error;
    }
  },

  // ⚠️ Request more info
  requestMoreInfo: async (id, payload) => {
    try {
      console.log(`⚠️ KYC | Requesting more info for ID: ${id}`, payload);
      const res = await api.patch(
        `/api/v1/kyc_reviews/${id}/request_more_info`,
        payload
      );
      console.log("✅ KYC | More info request success", res);
      return res;
    } catch (error) {
      console.error(`❌ KYC | Request more info failed (ID: ${id})`, error);
      throw error;
    }
  },

  // ❌ Reject
  rejectKyc: async (id, payload) => {
    try {
      console.log(`❌ KYC | Rejecting review ID: ${id}`, payload);
      const res = await api.patch(
        `/api/v1/kyc_reviews/${id}/reject`,
        payload
      );
      console.log("🚫 KYC | Reject success", res.data);
      return res.data;
    } catch (error) {
      console.error(`❌ KYC | Reject failed (ID: ${id})`, error);
      throw error;
    }
  },

  // 📄 Generate PDF
generatePdf: async (id) => {
  try {
    console.log(`📄 KYC | Generating PDF for review ID: ${id}`);

    const res = await api.get(
      `/api/v1/kyc_reviews/${id}/generate_pdf`,
      {
        responseType: "text", // ✅ CHANGE THIS
      }
    );

    // 🔥 Convert Base64 → Blob
    const base64 = res.data;

    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length)
      .fill(0)
      .map((_, i) => byteCharacters.charCodeAt(i));

    const byteArray = new Uint8Array(byteNumbers);

    const blob = new Blob([byteArray], { type: "application/pdf" });

    console.log("✅ KYC | PDF converted successfully");

    return blob;

  } catch (error) {
    console.error(`❌ KYC | PDF generation failed (ID: ${id})`, error);
    throw error;
  }
},
};

export default adminKycService;
