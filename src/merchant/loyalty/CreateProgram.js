/// merchant/CreateProgram.jsx

import React, { useState, useEffect, useMemo } from "react";
import { Gift, CalendarDays, Settings, Store } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";
// import merchantService from "../../services/merchantService";
import merchantStampsService from "../../services/merchantStampsService";
import { useToast } from "../../components/Toast/toastContext";

const CreateProgram = () => {
  const { showToast } = useToast();
  const navigate = useNavigate();

  const businessId = useMemo(() => {
    return (
      JSON.parse(localStorage.getItem("currentUser") || "{}")?.business_id ||
      localStorage.getItem("businessId")
    );
  }, []);

  // const [businessList, setBusinessList] = useState([]);
  // const [loadingBusinesses, setLoadingBusinesses] = useState(true);

  const [form, setForm] = useState({
    program_title: "",
    program_type: "",
    description: "",
    starts_at: "",
    ends_at: "",
    status: "active",
  });

  const [loading, setLoading] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  const currentUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("currentUser"));
    } catch (e) {
      console.error("❌ Failed to parse currentUser", e);
      return null;
    }
  }, []);

  const userId = currentUser?.id;
  if (!userId) {
    console.error("❌ userId not found in localStorage");
  }

  /* ================= FETCH BUSINESSES ================= */
  // useEffect(() => {
  //   const fetchBusinesses = async () => {
  //     try {
  //       const res = await merchantService.getAllBusinesses();
  //       const businesses = res?.data || res || [];
  //       setBusinessList(businesses);
  //     } catch (error) {
  //       showToast("Failed to load businesses", "error");
  //     } finally {
  //       setLoadingBusinesses(false);
  //     }
  //   };

  //   fetchBusinesses();
  // }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  useEffect(() => {
    console.log("📦 Loaded Business ID:", businessId);
  }, [businessId]);
  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("✅ Business ID from localStorage:", businessId);

    if (form.starts_at > form.ends_at) {
      showToast("End date must be after start date", "error");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        user_id: userId,
        business_id: Number(businessId), // ✅ from localStorage
        loyalty_program: {
          program_title: form.program_title,
          program_type: form.program_type,
          program_description: form.description,
          starts_at: form.starts_at,
          ends_at: form.ends_at,
          status: form.status,
        },
      };

      const response =
        await merchantStampsService.createLoyaltyProgram(payload);

      const createdProgram =
        response?.data?.loyalty_program ||
        response?.data ||
        response;

      if (!createdProgram?.id) {
        throw new Error("Program created but ID not returned");
      }

      showToast("Program created successfully!", "success");

      navigate(`/program-rules/${createdProgram.id}`);

    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to create program";

      showToast(message, "error");
    } finally {
      setLoading(false);
    }
  };

  if (!businessId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-md">
          <h2 className="text-2xl font-bold text-red-500 mb-4">
            No Business Found 🚫
          </h2>

          <p className="text-gray-700 mb-6">
            You can create a program only after creating your business.
          </p>

          <NeonGradientButton
            label="Create Business"
            onClick={() => navigate("/create-business")}
            customColors={{
              from: "#ff7cb7ff",
              via: "#EC3186",
              to: "#ff7cb7ff",
              shadow: "#EC3186",
            }}
            className="px-6 py-3 text-lg mx-auto"
          />
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen  text-gray-900 font-sans pt-24">
      <main className="px-12 py-10 space-y-10">

        {/* Header */}
        <div className="border-b pb-6">
          <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
            <Settings className="w-10 h-10 text-blue-600" />
            Create Campaign Program
          </h1>
          <p className="text-gray-700 mt-2 pl-14 text-lg">
            Define your campaign structure. Stamp cards can be added after creation.
          </p>
        </div>
<div
className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-[32px]
shadow-2xl
"
>
<div
className="
bg-white/95
backdrop-blur-xl
rounded-[32px]

"
>
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className=" rounded-[32px] p-8 grid md:grid-cols-2 gap-8 border border-gray-200"
        >

          {/* ================= BUSINESS SELECT ================= */}
          {/* <div className="md:col-span-2 text-black">
            <label className="block text-xl font-medium mb-2 flex items-center gap-2">
              <Store className="w-6 h-6 text-indigo-600" />
              Select Business
            </label>
            <select
              name="business_id"
              value={form.business_id}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 text-lg  focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              required
            >
              <option value="">
                {loadingBusinesses ? "Loading businesses..." : "Choose Business"}
              </option>
              {businessList.map((business) => (
                <option key={business.id} value={business.id}
                className="text-black">
                  {business.name}
                </option>
              ))}
            </select>
          </div> */}

          {/* Program Title */}
          <div>
            <label className="block text-xl font-medium mb-2 flex items-center gap-2">
              <Gift className="w-6 h-6 text-pink-500" />
              Program Title
            </label>
            <input
              type="text"
              name="program_title"
              value={form.program_title}
              onChange={handleChange}
              placeholder="e.g., Diwali Celebration Rewards 2026"
              className="w-full border rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-pink-500 focus:outline-none"
              required
            />
          </div>

          {/* Program Type */}
          <div>
            <label className="block text-xl font-medium mb-2">
              Program Type
            </label>

            <Select
              options={[
                // Event-Based
                { value: "festival_event", label: "Festival Event" },
                { value: "fiesta_promo", label: "Fiesta Promo" },
                { value: "holiday_special", label: "Holiday Special" },
                { value: "barangay_event", label: "Barangay Event" },

                // Seasonal
                { value: "summer_promo", label: "Summer Promo" },
                { value: "ber_months_promo", label: "Ber Months Promo" },
                { value: "christmas_special", label: "Christmas Special" },
                { value: "valentines_special", label: "Valentine’s Special" },
                { value: "back_to_school", label: "Back to School" },

                // Sales Campaign
                { value: "grand_opening", label: "Grand Opening" },
                { value: "anniversary_sale", label: "Anniversary Sale" },
                { value: "clearance_sale", label: "Clearance Sale" },
                { value: "limited_offer", label: "Limited Offer" },
                { value: "flash_promo", label: "Flash Promo" },

                // Customer-Based
                { value: "vip_rewards", label: "VIP Rewards" },
                { value: "student_rewards", label: "Student Rewards" },
                { value: "birthday_rewards", label: "Birthday Rewards" },
                { value: "loyalty_campaign", label: "Regular Loyalty Campaign" },
                { value: "referral_campaign", label: "Referral Campaign" },
              ]}
              value={
                form.program_type
                  ? {
                    value: form.program_type,
                    label:
                      form.program_type
                        .replaceAll("_", " ")
                        .replace(/\b\w/g, (c) => c.toUpperCase()),
                  }
                  : null
              }
              onChange={(selected) =>
                setForm({ ...form, program_type: selected?.value || "" })
              }
              placeholder="Search and select campaign type..."
              isSearchable
              className="text-lg"
              styles={{
                control: (base) => ({
                  ...base,
                  borderRadius: "0.5rem",
                  padding: "6px",
                }),
              }}
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-xl font-medium mb-2">
              Program Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={2}
              placeholder="Describe your campaign details..."
              className="w-full border rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
              required
            />
          </div>

          {/* Starts At */}
          <div>
            <label className="block text-xl font-medium mb-2 flex items-center gap-2">
              <CalendarDays className="w-6 h-6 text-green-500" />
              Starts At
            </label>
            <input
              type="date"
              name="starts_at"
              value={form.starts_at}
              onChange={handleChange}
              min={today}   // 🔥 blocks backdate
              className="w-full border rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
              required
            />
          </div>

          {/* Ends At */}
          <div>
            <label className="block text-xl font-medium mb-2 flex items-center gap-2">
              <CalendarDays className="w-6 h-6 text-red-500" />
              Ends At
            </label>
            <input
              type="date"
              name="ends_at"
              value={form.ends_at}
              onChange={handleChange}
              min={form.starts_at || today}  // 🔥 depends on start date
              className="w-full border rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
              required
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-xl font-medium mb-2">
              Program Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Submit */}
          <div className="col-span-2 flex justify-end mt-8">
            <NeonGradientButton
              type="submit"
              disabled={loading}
              label={loading ? "Creating..." : "Create Program & Configure Rules"}
              customColors={{
                from: "rgb(212, 106, 239)",
                via: "#9625ec",
                to: "rgb(171, 69, 244)",
                // shadow: "#7f09e0",
              }}
              className="px-10 py-4 text-xl whitespace-nowrap"
            />
          </div>
        </form>
        </div>
        </div>
      </main>
    </div>
  );
};

export default CreateProgram;