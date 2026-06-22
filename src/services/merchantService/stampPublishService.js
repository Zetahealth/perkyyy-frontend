// src/services/stampPublishService.js
import api from "../../utils/api"; // your axios instance

const stampPublishService = {
  publishStamp: async (payload) => {
    try {
      const res = await api.post("/api/v1/stamps/publish", payload);
      return res;
    } catch (error) {
      throw (
        error?.response?.data?.message ||
        "Failed to publish stamp"
      );
    }
  },
};

export default stampPublishService;
