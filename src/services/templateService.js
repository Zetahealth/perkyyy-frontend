import api from "../utils/api";

const templateService = {
  getTemplates: async () => {
    const response = await api.get("/api/v1/templates");
    console.log("📥 GET TEMPLATES RESPONSE:", response);
    return response;
  },

  createTemplate: async ({ name, category, icon }) => {
    console.log("🟢 CREATE TEMPLATE SERVICE CALLED");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("category", category);
    if (icon) formData.append("icon", icon);

    console.log("📤 CREATE TEMPLATE FORM DATA:");
    for (let pair of formData.entries()) {
      console.log(`   ${pair[0]}:`, pair[1]);
    }

    const response = await api.post("/api/v1/templates", formData);

    console.log("📥 CREATE TEMPLATE API RESPONSE:", response);
    return response;
  },

  updateTemplate: async (id, { name, category, icon }) => {
    console.log("🟠 UPDATE TEMPLATE SERVICE CALLED");
    console.log("🆔 Updating Template ID:", id);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("category", category);
    if (icon) formData.append("icon", icon);

    console.log("📤 UPDATE TEMPLATE FORM DATA:");
    for (let pair of formData.entries()) {
      console.log(`   ${pair[0]}:`, pair[1]);
    }

    const response = await api.put(
      `/api/v1/templates/${id}`,
      formData
    );

    console.log("📥 UPDATE TEMPLATE API RESPONSE:", response);
    return response;
  },
};

export default templateService;
