import api from "../../utils/api";

const UserStampService = {

  /* =========================
     GET USER JOINED STAMPS
     GET /api/v1/users/:id/joined_stamps
  ========================== */
  getJoinedStamps: async (userId) => {
    try {
      console.log("Fetching joined stamps for user:", userId);

      const response = await api.get(`/api/v1/users/${userId}/joined_stamps`);

      console.log("Joined Stamps Response:", response);
      return response;

    } catch (error) {
      console.error("Error fetching joined stamps:", error);
      throw error;
    }
  },


  /* =========================
     GET ACTIVE STAMPS
     GET /api/v1/users/:id/joined_stamps?status=active
  ========================== */
  getActiveStamps: async (userId) => {
    try {
      console.log("Fetching ACTIVE stamps for user:", userId);

      const response = await api.get(
        `/api/v1/users/${userId}/joined_stamps?status=active`
      );

      console.log("Active Stamps Response:", response);
      return response;

    } catch (error) {
      console.error("Error fetching active stamps:", error);
      throw error;
    }
  },


  /* =========================
     GET COMPLETED STAMPS
     GET /api/v1/users/:id/joined_stamps?status=completed
  ========================== */
  getCompletedStamps: async (userId) => {
    try {
      console.log("Fetching COMPLETED stamps for user:", userId);

      const response = await api.get(
        `/api/v1/users/${userId}/joined_stamps?status=completed`
      );

      console.log("Completed Stamps Response:", response);
      return response;

    } catch (error) {
      console.error("Error fetching completed stamps:", error);
      throw error;
    }
  },


  /* =========================
     GET EXPIRED STAMPS
     GET /api/v1/users/:id/joined_stamps?status=expired
  ========================== */
  getExpiredStamps: async (userId) => {
    try {
      console.log("Fetching EXPIRED stamps for user:", userId);

      const response = await api.get(
        `/api/v1/users/${userId}/joined_stamps?status=expired`
      );

      console.log("Expired Stamps Response:", response);
      return response;

    } catch (error) {
      console.error("Error fetching expired stamps:", error);
      throw error;
    }
  },


  /* =========================
     GET USER JOINED PROGRAMS
     GET /api/v1/users/:id/joined_programs
  ========================== */
  getJoinedPrograms: async (userId) => {
    try {
      console.log("Fetching joined programs for user:", userId);

      const response = await api.get(
        `/api/v1/users/${userId}/joined_programs`
      );

      console.log("Joined Programs Response:", response);
      return response;

    } catch (error) {
      console.error("Error fetching joined programs:", error);
      throw error;
    }
  },


  /* =========================
     GET ALL LOYALTY PROGRAMS
     GET /api/v1/loyalty_programs
  ========================== */
  getAllLoyaltyPrograms: async () => {
    try {
      console.log("Fetching all loyalty programs");

      const response = await api.get(`/api/v1/loyalty_programs`);

      console.log("Loyalty Programs Response:", response);
      return response;

    } catch (error) {
      console.error("Error fetching loyalty programs:", error);
      throw error;
    }
  }

};

export default UserStampService;