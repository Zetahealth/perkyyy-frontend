// src/utils/api.js

const API_BASE_URL = process.env.REACT_APP_API_URL || "";

if (!process.env.REACT_APP_API_URL) {
  console.warn(
    "⚠️ Using React proxy for API calls. Make sure 'proxy' is set in package.json if needed."
  );
} else {
  console.log(`✅ API Base URL loaded from .env → ${API_BASE_URL}`);
}

const buildQueryString = (params = {}) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      query.append(key, value);
    }
  });

  const qs = query.toString();
  return qs ? `?${qs}` : "";
};


/**
 * 🧠 Helper: get Authorization headers if merchantToken exists
 */
const getAuthHeaders = () => {
  const token = localStorage.getItem("token"); // legacy / optional
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/**
 * 🧠 Helper: get device headers (device_gem)
 */
const getDeviceHeaders = () => {
  const deviceId = localStorage.getItem("device_id");
  const deviceToken = localStorage.getItem("device_token");

  const headers = {};

  if (deviceId) headers["X-Device-Id"] = deviceId;
  if (deviceToken) headers["X-Device-Token"] = deviceToken;

  headers["X-Platform"] = "web";

  return headers;
};




/**
 * 🧠 Helper: log only in development mode
 */
const devLog = (...args) => {
  if (process.env.NODE_ENV === "development") {
    console.log(...args);
  }
};

const api = {
  /**
   * 🔹 POST request
   */
  post: async (endpoint, data, options = {}) => {
    const { params } = options;

    const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    const queryString = buildQueryString(params);
    const finalUrl = `${API_BASE_URL}${path}${queryString}`;

    devLog("📤 API POST Request:", finalUrl);
    devLog("📦 POST Payload:", data);

    const isFormData = data instanceof FormData;

    try {
      const res = await fetch(finalUrl, {
        method: "POST",
        headers: {
          Accept: "application/json",
          ...getAuthHeaders(),
          ...getDeviceHeaders(),
          ...(isFormData ? {} : { "Content-Type": "application/json" }),
        },
        body: isFormData ? data : JSON.stringify(data),
      });

      const text = await res.text();
      let responseData = {};
      try {
        responseData = text ? JSON.parse(text) : {};
      } catch {
        responseData = { raw: text };
      }

      if (!res.ok) {
        throw new Error(responseData.message || `POST ${endpoint} failed`);
      }

      devLog("✅ POST Response:", responseData);
      return responseData;
    } catch (err) {
      console.error("❌ POST API Error:", err);
      throw err;
    }
  },


  /**
   * 🔹 GET request
   */
  get: async (endpoint, options = {}) => {
    const { params } = options;

    const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    const queryString = buildQueryString(params);
    const finalUrl = `${API_BASE_URL}${path}${queryString}`;

    devLog("📥 API GET Request:", finalUrl);

    try {
      const res = await fetch(finalUrl, {
        method: "GET",
        headers: {
          Accept: "application/json",
          ...getAuthHeaders(),
          ...getDeviceHeaders(),
        },
        credentials: "omit",
      });

      const text = await res.text();
      let responseData = {};
      try {
        responseData = text ? JSON.parse(text) : {};
      } catch {
        responseData = { raw: text };
      }

      if (!res.ok) {
        throw new Error(responseData.message || `GET ${endpoint} failed`);
      }

      devLog("✅ GET Response:", responseData);
      return responseData;
    } catch (err) {
      console.error("❌ GET API Error:", err);
      throw err;
    }
  },


  /**
   * 🔹 PUT request
   */
  put: async (endpoint, data, options = {}) => {
    const { params } = options;
    const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    const finalUrl = `${API_BASE_URL}${path}${buildQueryString(params)}`;

    devLog("✏️ API PUT Request:", finalUrl);
    devLog("📦 PUT Payload:", data);

    const isFormData = data instanceof FormData;

    try {
      const res = await fetch(finalUrl, {
        method: "PUT",
        headers: {
          Accept: "application/json",
          ...getAuthHeaders(),
          ...getDeviceHeaders(),
          // ❗ DO NOT set Content-Type for FormData
          ...(isFormData ? {} : { "Content-Type": "application/json" }),
        },
        body: isFormData ? data : JSON.stringify(data),
      });

      const text = await res.text();
      let responseData = {};
      try {
        responseData = text ? JSON.parse(text) : {};
      } catch {
        responseData = { raw: text };
      }

      if (!res.ok) {
        throw new Error(responseData.message || `PUT ${endpoint} failed`);
      }

      devLog("✅ PUT Response:", responseData);
      return responseData;
    } catch (err) {
      console.error("❌ PUT API Error:", err);
      throw err;
    }
  },

  /**
   * 🔹 PATCH request
   */
  patch: async (endpoint, data, options = {}) => {
    const { params } = options;
    const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    const finalUrl = `${API_BASE_URL}${path}${buildQueryString(params)}`;

    devLog("🩹 API PATCH Request:", finalUrl);
    devLog("📦 PATCH Payload:", data);

    const isFormData = data instanceof FormData;

    try {
      const res = await fetch(finalUrl, {
        method: "PATCH",
        headers: {
          Accept: "application/json",
          ...getAuthHeaders(),
          ...getDeviceHeaders(),
          ...(isFormData ? {} : { "Content-Type": "application/json" }),
        },
        body: isFormData ? data : JSON.stringify(data),
      });

      const text = await res.text();
      let responseData = {};
      try {
        responseData = text ? JSON.parse(text) : {};
      } catch {
        responseData = { raw: text };
      }

      if (!res.ok) {
        throw new Error(responseData.message || `PATCH ${endpoint} failed`);
      }

      devLog("✅ PATCH Response:", responseData);
      return responseData;
    } catch (err) {
      console.error("❌ PATCH API Error:", err);
      throw err;
    }
  },


  /**
   * 🔹 DELETE request
   */
  delete: async (endpoint, data = {}, options = {}) => {
    const { params } = options;

    const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    const queryString = buildQueryString(params);
    const finalUrl = `${API_BASE_URL}${path}${queryString}`;

    console.log("🗑️ DELETE API CALL");
    console.log("URL:", finalUrl);
    console.log("BODY:", data);

    try {
      const res = await fetch(finalUrl, {
        method: "DELETE",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json", // ✅ IMPORTANT
          ...getAuthHeaders(),
          ...getDeviceHeaders(),
        },
        body: JSON.stringify(data), // ✅ THIS WAS MISSING
      });

      const text = await res.text();
      let responseData = {};

      try {
        responseData = text ? JSON.parse(text) : {};
      } catch {
        responseData = { raw: text };
      }

      if (!res.ok) {
        console.error("❌ DELETE FAILED RESPONSE:", responseData);
        throw new Error(responseData.message || `DELETE ${endpoint} failed`);
      }

      console.log("✅ DELETE SUCCESS:", responseData);
      return responseData;

    } catch (err) {
      console.error("❌ DELETE API ERROR:", err);
      throw err;
    }
  },
};

export default api;
