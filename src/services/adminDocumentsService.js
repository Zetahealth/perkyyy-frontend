import api from "../utils/api";

const adminDocumentsService = {
  // 📊 Summary
  getSummary: async () => {
    const res = await api.get("/api/v1/documents/summary");
    return res.data;
  },

  // 📄 List documents (with filters & pagination)
  getDocuments: async (params = {}) => {
    const res = await api.get("/api/v1/documents", { params });
    return res;
  },

  // 📄 Single document
  getDocumentById: async (id) => {
    const res = await api.get(`/api/v1/documents/${id}`);
    return res.data;
  },

  // ⬆ Upload document
  uploadDocument: async (formData) => {
    const res = await api.post("/api/v1/documents", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  // ❌ Delete document
  deleteDocument: async (id) => {
    const res = await api.delete(`/api/v1/documents/${id}`);
    return res.data;
  },

  // 📥 Export CSV
  exportCsv: async () => {
    const res = await api.get("/api/v1/documents/export?format=csv", {
      responseType: "blob",
    });
    return res.data;
  },
};

export default adminDocumentsService;

