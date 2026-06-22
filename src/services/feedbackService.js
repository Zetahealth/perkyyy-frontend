import api from "../utils/api";

const FeedbackService = {
  // ✅ Submit Feedback
  submitFeedback: async (data) => {
    try {
      const res = await api.post("api/v1/business_feedbacks", data);
      return res.data;
    } catch (err) {
      console.error("❌ Feedback submit failed:", err);
      throw err;
    }
  },

  // ✅ Get Feedbacks by Business ID (NEW)
  getBusinessFeedbacks: async (businessId) => {
    try {
      const res = await api.get(`api/v1/business_feedbacks/${businessId}`);
      return res;
    } catch (err) {
      console.error("❌ Fetch feedbacks failed:", err);
      throw err;
    }
  },
    // ✅ Get Feedbacks by Business ID (NEW)
  getBusinessFeedbacksId: async (businessId,userId) => {
    try {
      const res = await api.get(`api/v1/business_feedbacks/${businessId}/${userId}`);
      return res;
    } catch (err) {
      console.error("❌ Fetch feedbacks failed:", err);
      throw err;
    }
  },

};

export default FeedbackService;