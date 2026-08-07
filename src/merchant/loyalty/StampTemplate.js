// // src/components/StampTemplate.js
// import React, { useState, useEffect } from "react";
// import { X, Image, Pencil } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import templateService from "../../services/templateService";
// import PlaceholderImg from "../../assets/stampe/ModernBlue.png";


// const StampTemplate = () => {
//   const [templates, setTemplates] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingTemplate, setEditingTemplate] = useState(null);

//   const [templateName, setTemplateName] = useState("");
//   const [category, setCategory] = useState("Food");
//   const [file, setFile] = useState(null);
//   const [preview, setPreview] = useState(null);

//   const navigate = useNavigate();

//   /* =========================
//      LOAD TEMPLATES
//   ========================= */
//   useEffect(() => {
//     fetchTemplates();
//   }, []);

//   const fetchTemplates = async () => {
//     try {
//       setLoading(true);
//       const res = await templateService.getTemplates();

//       console.log("TEMPLATES FROM API:", res);

//       setTemplates(Array.isArray(res) ? res : []);

//       console.log("TEMPLATES FROM API:", res);

//     } catch (err) {
//       console.error("Failed to load templates", err);
//       setTemplates([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* =========================
//      IMAGE UPLOAD
//   ========================= */
//   const handleImageUpload = (e) => {
//     const img = e.target.files[0];
//     setFile(img);
//     setPreview(URL.createObjectURL(img));
//   };

//   /* =========================
//      CREATE / UPDATE
//   ========================= */
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     console.log("🟡 SUBMIT CLICKED");
//     console.log("📝 Editing Template:", editingTemplate);
//     console.log("📝 Form Values:", {
//       templateName,
//       category,
//       file,
//     });

//     if (!templateName || !category || (!file && !editingTemplate)) {
//       alert("Please fill all required fields");
//       return;
//     }

//     try {
//       setLoading(true);

//       if (editingTemplate) {
//         console.log("🟠 UPDATE TEMPLATE FLOW");
//         console.log("🆔 Template ID:", editingTemplate.id);

//         const payload = {
//           name: templateName,
//           category,
//           icon: file,
//         };

//         console.log("📦 Payload BEFORE sending to service:", payload);

//         const response = await templateService.updateTemplate(
//           editingTemplate.id,
//           payload
//         );

//         console.log("✅ UPDATE TEMPLATE RESPONSE:", response);
//       } else {
//         console.log("🟢 CREATE TEMPLATE FLOW");

//         const payload = {
//           name: templateName,
//           category,
//           icon: file,
//         };

//         console.log("📦 Payload BEFORE sending to service:", payload);

//         const response = await templateService.createTemplate(payload);

//         console.log("✅ CREATE TEMPLATE RESPONSE:", response);
//       }

//       setIsModalOpen(false);
//       resetForm();
//       fetchTemplates();
//     } catch (err) {
//       console.error("❌ TEMPLATE SAVE FAILED:", err);
//       alert("Failed to save template");
//     } finally {
//       setLoading(false);
//     }
//   };


//   const resetForm = () => {
//     setTemplateName("");
//     setCategory("Food");
//     setFile(null);
//     setPreview(null);
//     setEditingTemplate(null);
//   };

//   const handleEdit = (template) => {
//     setEditingTemplate(template);
//     setTemplateName(template.name);
//     setCategory(template.category);
//     setPreview(template.icon_url);
//     setIsModalOpen(true);
//   };

//   return (
//     <div className="min-h-screen bg-[#fcd600ff] pt-32 px-12">
//       <main className="relative z-10">
//         {/* HEADER */}
//         <div className="mb-8 py-4 flex justify-between items-center">
//           <div>
//             <h1 className="text-5xl font-bold mb-2">My Stamp Templates</h1>
//             <p className="text-gray-200 text-xl">
//               View, edit, or add your custom stamp designs.
//             </p>
//           </div>

//           {/* <button
//             onClick={() => navigate("/stamp-card")}
//             className="bg-[#EC3186] text-white px-6 py-3 rounded-xl"
//           >
//             Go to Stamp Card
//           </button> */}
//         </div>

//         {/* GRID */}
//         {loading ? (
//           <p className="text-white text-xl">Loading...</p>
//         ) : templates.length === 0 ? (
//           <p className="text-white text-xl">
//             No templates found
//           </p>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 pb-8">
//             {templates.map((t) => (
//               <div
//                 key={t.id}
//                 className="bg-white rounded-3xl overflow-hidden shadow relative"
//               >
//                 <img
//                   src={t.icon_url || PlaceholderImg}
//                   alt={t.name}
//                   className="w-full h-96 object-cover"
//                 />

//                 <button
//                   onClick={() => handleEdit(t)}
//                   className="absolute top-4 right-4 bg-[#EC3186] p-2 rounded-full text-white"
//                 >
//                   <Pencil className="w-5 h-5" />
//                 </button>

//                 <div className="p-6">
//                   <h3 className="text-xl font-bold text-gray-800">
//                     {t.name}
//                   </h3>
//                   <p className="text-gray-500">{t.category}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}


//         {/* MODAL */}
//         {isModalOpen && (
//           <div className="fixed inset-0 top-16 bg-black/50 flex justify-center items-center z-50">
//             <div className="bg-white rounded-3xl p-8 w-full max-w-md relative text-black">
//               <button
//                 onClick={() => {
//                   setIsModalOpen(false);
//                   resetForm();
//                 }}
//                 className="absolute right-4"
//               >
//                 <X />
//               </button>

//               <h2 className="text-3xl font-bold text-[#EC3186] mb-6 text-center">
//                 {editingTemplate ? "Edit Template" : "Create Template"}
//               </h2>

//               <form onSubmit={handleSubmit} className="space-y-4">
//                 {/* IMAGE */}
//                 <div className="flex flex-col items-center">
//                   {preview ? (
//                     <img
//                       src={preview}
//                       className="w-32 h-32 object-cover rounded-lg mb-3"
//                     />
//                   ) : (
//                     <div className="w-32 h-32 border-2 border-dashed flex items-center justify-center">
//                       <Image />
//                     </div>
//                   )}

//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={handleImageUpload}
//                   />
//                 </div>

//                 {/* NAME */}
//                 <input
//                   type="text"
//                   placeholder="Template name"
//                   value={templateName}
//                   onChange={(e) => setTemplateName(e.target.value)}
//                   className="w-full border p-3 rounded-lg"
//                 />

//                 {/* CATEGORY */}
//                 <select
//                   value={category}
//                   onChange={(e) => setCategory(e.target.value)}
//                   className="w-full border p-3 rounded-lg"
//                 >
//                   <option>Food</option>
//                   <option>Retail</option>
//                   <option>Fashion</option>
//                   <option>Events</option>
//                 </select>

//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="w-full bg-[#EC3186] text-white py-3 rounded-lg"
//                 >
//                   {loading ? "Saving..." : "Save Template"}
//                 </button>
//               </form>
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default StampTemplate;




// src/components/StampTemplate.js
import React, { useState, useEffect } from "react";
import { X, Pencil, Trash2, Share2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import merchantStampsService from "../../services/merchantStampsService";
import Logo from "../../assets/image-removebg-preview.png";

const StampTemplate = () => {
  const [stampCards, setStampCards] = useState([]);
  const [editingCard, setEditingCard] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cardCode, setCardCode] = useState("");
  const [cardTitle, setCardTitle] = useState("");
  const [requiredStamps, setRequiredStamps] = useState("");
  const [minPurchase, setMinPurchase] = useState("");
  const [totalUnits, setTotalUnits] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [editImage, setEditImage] = useState(null);
  const [editPreview, setEditPreview] = useState(null);

  const navigate = useNavigate();

  /* =========================
     LOAD ALL STAMP CARDS
  ========================= */
  useEffect(() => {
    loadStampCards();
  }, []);

  const loadStampCards = async () => {
    try {
      console.log("📤 Loading all stamps...");

      const data = await merchantStampsService.getStamps();

      console.log("📥 All Stamps →", data);

      const stampsArray = data.stamps || data;

      // ✅ Get logged-in user
      const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
      const userId = currentUser?.id;

      console.log("👤 Logged-in userId:", userId);

      const today = new Date().toISOString().split("T")[0];

      const filteredStamps = (Array.isArray(stampsArray) ? stampsArray : []).filter(
        (stamp) => {
          const isUserStamp = stamp.user_id === userId;

          const notExpired =
            stamp.expires_at &&
            stamp.expires_at >= today;

          return isUserStamp && notExpired;
        }
      );

      console.log("✅ Filtered Stamp Cards:", filteredStamps);

      setStampCards(filteredStamps);

    } catch (error) {
      console.error("❌ Failed to load stamps:", error.message);
    }
  };

  /* =========================
     EDIT
  ========================= */
  const handleEdit = async (card) => {
    try {
      console.log("📤 Loading stamp ID:", card.id);

      const data = await merchantStampsService.getStampById(card.id);

      const stamp = data.stamp || data;

      setEditingCard(stamp);
      setCardCode(stamp.stamp_code);
      setCardTitle(stamp.card_title);
      setRequiredStamps(stamp.required_stamps);
      setMinPurchase(stamp.min_purchase);
      setTotalUnits(stamp.total_units);
      setExpiryDate(stamp.expires_at);

      // ✅ IMPORTANT FIX
      setEditPreview(stamp.image_url || null);
      setEditImage(null);

      setIsModalOpen(true);

    } catch (error) {
      console.error("❌ Failed to load stamp:", error.message);
    }
  };

  const handleEditImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setEditImage(file); // ✅ send actual file
    setEditPreview(URL.createObjectURL(file)); // preview only
  };

  const handleUpdate = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser"));

      const formData = new FormData();

      formData.append("user_id", currentUser.id);
      formData.append("loyalty_program_id", editingCard.loyalty_program_id);

      formData.append("stamp[stamp_code]", cardCode);
      formData.append("stamp[total_units]", totalUnits);
      formData.append("stamp[icon_type]", editingCard.icon_type);
      formData.append("stamp[card_title]", cardTitle);
      formData.append("stamp[required_stamps]", requiredStamps);
      formData.append("stamp[min_purchase]", minPurchase);
      formData.append("stamp[expires_at]", expiryDate);
      formData.append("stamp[reward_title]", editingCard.reward_title);
      formData.append("stamp[reward_description]", editingCard.reward_description);
      formData.append("stamp[reward_value]", editingCard.reward_value);

      // ✅ IMAGE UPLOAD
      if (editImage instanceof File) {
        formData.append("stamp[image]", editImage);
      }

      console.log("📤 Updating stamp with image...");

      await merchantStampsService.updateStamp(editingCard.id, formData);

      alert("✅ Stamp Updated Successfully!");

      setIsModalOpen(false);
      setEditingCard(null);
      loadStampCards();

    } catch (error) {
      console.error("❌ Update failed:", error.message);
      alert("Failed to update stamp");
    }
  };

  /* =========================
     DELETE
  ========================= */
  const handleDelete = async (card) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this stamp?"
    );

    if (!confirmDelete) return;

    try {
      console.log("📤 Deleting stamp ID:", card.id);

      await merchantStampsService.deleteStamp(card.id);

      alert("🗑 Stamp Deleted Successfully!");

      setStampCards((prev) =>
        prev.filter((item) => item.id !== card.id)
      );

    } catch (error) {
      console.error("❌ Delete failed:", error.message);
      alert("Failed to delete stamp");
    }
  };

  /* =========================
     SHARE
  ========================= */
  const handleShare = (card) => {
    navigate("/stamp-publish", { state: { stamp: card } });
  };
  return (
    <div className="min-h-screen bg-[#f4f5ff] pt-32 px-12 pb-8 relative overflow-hidden">

      {/* Deep Purple Glow Backgrounds */}
      <div className="absolute top-[-120px] left-[-100px] w-[420px] h-[420px] bg-purple-700/30 blur-[140px] rounded-full"></div>

      <div className="absolute top-[30%] right-[-120px] w-[350px] h-[350px] bg-fuchsia-600/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] left-[35%] w-[400px] h-[400px] bg-indigo-700/20 blur-[130px] rounded-full"></div>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-8 pt-4">

          {/* LEFT SIDE */}
          <div>
            <h1 className="text-5xl font-bold text-[#1e1b4b]">
              Stamp Card Templates
            </h1>

            <p className="text-gray-600 text-xl">
              View, edit, or manage your custom stamp designs.
            </p>
          </div>

          {/* RIGHT SIDE BUTTON */}
          <button
            onClick={() => navigate("/stamp-rules")}
            className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600
             text-white px-6 py-3 rounded-2xl text-lg font-semibold
             shadow-xl hover:scale-105 transition-all duration-300"
          >
            + Create Stamp Card
          </button>

        </div>

        {stampCards.length === 0 ? (
          <p className="text-white text-xl">
            No stamp cards found
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {stampCards.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-3xl shadow overflow-hidden relative"
              >
                <img
                  src={card.image_url || Logo}
                  alt="stamp"
                  className="w-full h-80 object-fill"
                  onError={(e) => (e.target.src = Logo)}
                />

                <div className="p-6 text-[#1e1b4b]">
                  <h3 className="text-xl font-bold mb-2">
                    {card.card_title}
                  </h3>

                  <p><strong>Code:</strong> {card.stamp_code}</p>
                  <p><strong>Required:</strong> {card.required_stamps}</p>
                  <p><strong>Min Purchase:</strong> ₹{card.min_purchase}</p>
                  <p><strong>Total Members:</strong> {card.total_units}</p>
                  <p><strong>Expiry:</strong> {card.expires_at}</p>

                  <div className="mt-4 bg-gradient-to-r 
                from-pink-50 via-purple-50 to-blue-50
                border border-purple-100
                p-4 rounded-2xl">
                    <strong>Reward Title: {" "}{card.reward_title}</strong>
                    <p>Reward Description:{" "}{card.reward_description}</p>
                    <p>Reward Value:{" "}{card.reward_value}</p>
                  </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <button
                    onClick={() => handleEdit(card)}
                    className="bg-gradient-to-r from-pink-500 to-purple-700 p-2 rounded-full text-white"
                  >
                    <Pencil size={16} />
                  </button>

                  {/* <button
                    onClick={() => handleShare(card)}
                    className="bg-gradient-to-r from-blue-500 to-purple-700 p-2 rounded-full text-white"
                  >
                    <Share2 size={16} />
                  </button> */}

                  <button
                    onClick={() => handleDelete(card)}
                    className="bg-red-500 p-2 rounded-full text-white"
                  >
                    <Trash2 size={16} />
                  </button>


                </div>
              </div>
            ))}
          </div>
        )}

        {/* EDIT MODAL */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-8 w-full max-w-xl text-black">
              <h2 className="text-2xl font-bold mb-6 text-center">
                Edit Stamp Card
              </h2>

              {/* IMAGE SECTION */}
              <div className="flex flex-col items-center mb-6">
                <label className="text-sm font-semibold mb-2 self-start">
                  Template Image
                </label>

                {editPreview ? (
                  <img
                    src={editPreview}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded-lg mb-3 border"
                  />
                ) : (
                  <div className="w-32 h-32 border-2 border-dashed flex items-center justify-center rounded-lg mb-3">
                    No Image
                  </div>
                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleEditImageUpload}
                  className="text-sm"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-2">
                {/* TITLE */}
                <div className="mb-2">
                  <label className="block text-md font-semibold mb-2">
                    Stamp code
                  </label>
                  <input
                    type="text"
                    value={cardCode}
                    onChange={(e) => setCardCode(e.target.value)}
                    className="w-full border p-3 rounded-lg text-md"
                    placeholder="Enter card title"
                  />
                </div>
                {/* TITLE */}
                <div className="mb-2">
                  <label className="block text-md font-semibold mb-2">
                    Card Title
                  </label>
                  <input
                    type="text"
                    value={cardTitle}
                    onChange={(e) => setCardTitle(e.target.value)}
                    className="w-full border p-3 rounded-lg text-md"
                    placeholder="Enter card title"
                  />
                </div>

                {/* REQUIRED STAMPS */}
                <div className="mb-2">
                  <label className="block text-md font-semibold mb-2">
                    Required Stamps
                  </label>
                  <input
                    type="number"
                    value={requiredStamps}
                    onChange={(e) => setRequiredStamps(e.target.value)}
                    className="w-full border p-3 rounded-lg text-md"
                    placeholder="Enter required stamps"
                  />
                </div>

                {/* MIN PURCHASE */}
                <div className="mb-2">
                  <label className="block text-md font-semibold mb-2">
                    Minimum Purchase Amount
                  </label>
                  <input
                    type="number"
                    value={minPurchase}
                    onChange={(e) => setMinPurchase(e.target.value)}
                    className="w-full border p-3 rounded-lg text-md"
                    placeholder="Enter minimum purchase amount"
                  />
                </div>

                {/* TOTAL UNITS */}
                <div className="mb-2">
                  <label className="block text-md font-semibold mb-2">
                    Total Units (Users Allowed)
                  </label>
                  <input
                    type="number"
                    value={totalUnits}
                    onChange={(e) => setTotalUnits(e.target.value)}
                    className="w-full border p-3 rounded-lg text-md"
                    placeholder="Enter total units"
                  />
                </div>

                {/* EXPIRY DATE */}
                <div className="mb-6">
                  <label className="block text-md font-semibold mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="date"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="w-full border p-3 rounded-lg text-md"
                  />
                </div>
              </div>

              {/* BUTTONS */}
              <div className="flex justify-between">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded-lg"
                >
                  Cancel
                </button>

                <button
                  onClick={handleUpdate}
                  className="px-4 py-2 bg-[#EC3186] text-white rounded-lg"
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StampTemplate;