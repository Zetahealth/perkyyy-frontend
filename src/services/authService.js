// src/services/authService.js
import api from "../utils/api";

const authService = {
  // 📝 Register User
  register: async (userData) => {
    try {
      // ✅ Backend (Rails) expects snake_case inside a user object
      const payload = {
        user: {
          full_name: userData.fullName,
          email: userData.email,
          password: userData.password,
          password_confirmation: userData.confirmPassword || userData.password,
          role: userData.role || "user",
          phone_number: userData.phoneNumber,
        },
      };

      console.log("📤 [authService] Sending Register Payload →", payload);

      // ✅ FIXED: Correct destructuring
      const data = await api.post("/users", payload);

      console.log("📥 [authService] Raw Response →", data);

      // ✅ Normalize response
      const normalizedResponse = {
        user: {
          id: data?.user?.id,
          email: data?.user?.email,
          full_name: data?.user?.full_name,
          phone_number: data?.user?.phone_number,

          role: data?.user?.role || "user",
        },
        qr_code_url: data?.qr_code_url,
        apple_wallet_pass_url: data?.apple_wallet_pass_url,
      };

      console.log("✅ [authService] Normalized Response →", normalizedResponse);

      return normalizedResponse;
    } catch (error) {
      console.error("❌ [authService] Register API Error →", error);

      const message =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "Registration failed";
      throw new Error(message);
    }
  },

  // 🔑 Login User
  login: async (credentials) => {
    try {
      const payload = {
        user: {
          email: credentials.email,
          password: credentials.password,
        },
      };

      console.log("📤 [authService] Sending Login Payload →", payload);

      // Call the backend API
      const data = await api.post("/users/sign_in", payload);

      console.log("📥 [authService] Raw Login Response →", data);

      // ✅ Normalize for frontend usage
      const normalizedResponse = {
        message: data?.message || "Logged in successfully.",
        user: {
          id: data?.user?.id,
          email: data?.user?.email,
          full_name: data?.user?.full_name,
          phone_number: data?.user?.phone_number,
          role: data?.user?.role,
          business_id: data?.user.business_id,   // ✅ ADD THIS
          status: data?.user?.status,
          active: data?.user?.active,
        },
        qr_code_url: data?.qr_code_url,
        apple_wallet_pass_url: data?.apple_wallet_pass_url,
      };


      console.log("✅ [authService] Normalized Login Response →", normalizedResponse);

      // Save in localStorage
      localStorage.setItem("currentUser", JSON.stringify(normalizedResponse.user));
      localStorage.setItem("perkyyy_user", JSON.stringify(normalizedResponse));

      return normalizedResponse;
    } catch (error) {
      console.error("❌ [authService] Login API Error →", error);

      const message =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "Login failed";
      throw new Error(message);
    }
  },

  // 🌐 Google Login — uses your existing api utility + .env base URL
  googleLogin: async (idToken) => {
    try {
      console.log("📤 [authService] Sending Google ID Token →", idToken);

      const data = await api.post("/api/v1/auth/google", { id_token: idToken });
      console.log("📥 [authService] Google Login Response →", data);

      const user = data?.user;
      if (!user) throw new Error("Invalid user data from Google login");

      localStorage.setItem("currentUser", JSON.stringify(user));
      localStorage.setItem("perkyyy_user", JSON.stringify(data));

      return data;
    } catch (error) {
      console.error("❌ [authService] Google Login Error →", error);
      const message =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "Google login failed";
      throw new Error(message);
    }
  },

  // 🟦 Facebook Login (if supported by backend)
  facebookLogin: async (accessToken) => {
    try {
      console.log("📤 [authService] Sending Facebook Access Token →", accessToken);

      const data = await api.post("/api/v1/auth/facebook", {
        access_token: accessToken,
      });

      console.log("📥 [authService] Facebook Login Response →", data);

      const user = data?.user;
      if (!user) throw new Error("Invalid user data from Facebook login");

      localStorage.setItem("currentUser", JSON.stringify(user));
      localStorage.setItem("perkyyy_user", JSON.stringify(data));

      return data;
    } catch (error) {
      console.error("❌ [authService] Facebook Login Error →", error);
      const message =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "Facebook login failed";
      throw new Error(message);
    }
  },

  // 🔄 Forgot Password (POST → /users/password)
  forgotPassword: async (email) => {
    try {
      const payload = { email: email };

      console.log("📤 [authService] Sending Forgot Password Payload →", payload);

      const data = await api.post("/users/password", payload);

      console.log("📥 [authService] Forgot Password Response →", data);

      const normalizedResponse = {
        message: data?.message || "Password reset link sent to your email.",
        status: data?.status || "success",
      };

      console.log("✅ [authService] Normalized Forgot Password Response →", normalizedResponse);
      return normalizedResponse;
    } catch (error) {
      console.error("❌ [authService] Forgot Password API Error →", error);

      const message =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "Failed to send password reset link";
      throw new Error(message);
    }
  },


  // 🔐 Reset Password (PUT → /users/password)
  resetPassword: async (token, password, passwordConfirmation) => {
    try {
      const payload = {
        reset_password_token: token,
        password,
        password_confirmation: passwordConfirmation || password,
      };

      console.log("📤 [authService] Sending Reset Password Payload →", payload);

      const data = await api.put("/users/password", payload);

      console.log("📥 [authService] Reset Password Response →", data);

      const normalizedResponse = {
        message: data?.message || "Password reset successfully.",
        status: data?.status || "success",
      };

      console.log("✅ [authService] Normalized Reset Password Response →", normalizedResponse);
      return normalizedResponse;
    } catch (error) {
      console.error("❌ [authService] Reset Password API Error →", error);

      const message =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        error?.message ||
        "Password reset failed";
      throw new Error(message);
    }
  },

};

export default authService;


