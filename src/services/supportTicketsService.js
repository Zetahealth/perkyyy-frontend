import api from "../utils/api";

/**
 * 🎫 SUPPORT TICKETS SERVICE
 * Centralized API layer for tickets, actions & messages
 */

const supportTicketsService = {

  /* ============================
     📋 TICKETS
  ============================ */

  // 🔹 Get all tickets
  getTickets: async (params = {}) => {
    try {
      console.log("📡 SupportTickets | Fetching tickets", params);
      const res = await api.get("/api/v1/support_tickets", { params });
      console.log("✅ SupportTickets | Tickets fetch success", res);
      return res;
    } catch (error) {
      console.error("❌ SupportTickets | Tickets fetch failed", error);
      throw error;
    }
  },

  // 🔹 Get single ticket
  getTicketById: async (id) => {
    try {
      console.log(`📡 SupportTickets | Fetching ticket ${id}`);
      const res = await api.get(`/api/v1/support_tickets/${id}`);
      console.log("✅ SupportTickets | Ticket fetch success", res);
      return res;
    } catch (error) {
      console.error("❌ SupportTickets | Ticket fetch failed", error);
      throw error;
    }
  },

  // 🔹 Create ticket
  createTicket: async (payload) => {
    try {
      console.log("📡 SupportTickets | Creating ticket", payload);
      const res = await api.post("/api/v1/support_tickets", payload);
      console.log("✅ SupportTickets | Create ticket success", res);
      return res;
    } catch (error) {
      console.error("❌ SupportTickets | Create ticket failed", error);
      throw error;
    }
  },

  /* ============================
     ⚙️ TICKET ACTIONS
  ============================ */

  // 🔹 Assign ticket
  assignTicket: async (ticketId, adminUserId) => {
    try {
      console.log(`📡 SupportTickets | Assigning ticket ${ticketId}`);
      const res = await api.post(
        `/api/v1/support_tickets/${ticketId}/assign`,
        { admin_user_id: adminUserId }
      );
      console.log("✅ SupportTickets | Assign success", res);
      return res;
    } catch (error) {
      console.error("❌ SupportTickets | Assign failed", error);
      throw error;
    }
  },

  // 🔹 Resolve ticket
  resolveTicket: async (ticketId) => {
    try {
      console.log(`📡 SupportTickets | Resolving ticket ${ticketId}`);
      const res = await api.post(
        `/api/v1/support_tickets/${ticketId}/resolve`
      );
      console.log("✅ SupportTickets | Resolve success", res);
      return res;
    } catch (error) {
      console.error("❌ SupportTickets | Resolve failed", error);
      throw error;
    }
  },

  // 🔹 Escalate ticket
  escalateTicket: async (ticketId) => {
    try {
      console.log(`📡 SupportTickets | Escalating ticket ${ticketId}`);
      const res = await api.post(
        `/api/v1/support_tickets/${ticketId}/escalate`
      );
      console.log("✅ SupportTickets | Escalate success", res);
      return res;
    } catch (error) {
      console.error("❌ SupportTickets | Escalate failed", error);
      throw error;
    }
  },

  /* ============================
     💬 MESSAGES
  ============================ */

  // 🔹 Add message to ticket
  createMessage: async (payload) => {
    try {
      console.log("📡 SupportTickets | Creating message", payload);
      const res = await api.post("/api/v1/ticket_messages", payload);
      console.log("✅ SupportTickets | Message create success", res);
      return res;
    } catch (error) {
      console.error("❌ SupportTickets | Message create failed", error);
      throw error;
    }
  },
};

export default supportTicketsService;
