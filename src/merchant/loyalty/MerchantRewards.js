import React, { useEffect, useState } from "react";
import { Edit, Plus, Trash2, X } from "lucide-react";
import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";
import programRewardsService from "../../services/programRewardsService";

import { useNavigate } from "react-router-dom";

const MerchantRewards = () => {
  /* =======================
     STATE
  ======================= */
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteReward, setDeleteReward] = useState(null);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [rewards, setRewards] = useState([]);

  const [newReward, setNewReward] = useState({
    reward_name: "",
    reward_type: "Discount",
    discount: "",
    status: "Active",
  });

  /* =======================
     LOAD REWARDS
  ======================= */
  useEffect(() => {
    fetchRewards();
  }, []);

  const fetchRewards = async () => {
    try {
      setLoading(true);

      const res = await programRewardsService.getAllRewards();

      const currentUser = JSON.parse(localStorage.getItem("currentUser"));
      const businessId = currentUser?.business_id;

      const filteredRewards = (res?.rewards || []).filter(
        reward => reward.merchant?.business_id === businessId
      );

      setRewards(filteredRewards);
    } catch (err) {
      console.error("Failed to load rewards", err);
      setRewards([]);
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     FORM HANDLERS
  ======================= */
  const handleRewardChange = (e) => {
    setNewReward({ ...newReward, [e.target.name]: e.target.value });
  };

  const handleNew = () => {
    setIsEditing(false);
    setEditId(null);
    setNewReward({
      reward_name: "",
      reward_type: "Discount",
      discount: "",
      status: "Active",
    });
    setShowModal(true);
  };

  const handleEdit = (reward) => {
    navigate(`/cards`);
  };

  /* =======================
     SAVE (CREATE / UPDATE)
  ======================= */
  const handleSaveReward = async () => {
    if (!newReward.reward_name || !newReward.discount) return;

    try {
      setLoading(true);

      if (isEditing && editId) {
        await programRewardsService.updateReward(editId, newReward);
      } else {
        await programRewardsService.createReward(newReward);
      }

      setShowModal(false);
      fetchRewards();
    } catch (err) {
      console.error("Save failed", err);
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     DELETE FLOW
  ======================= */
  const openDeleteModal = (reward) => {
    setDeleteReward(reward);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!deleteReward) return;

    try {
      setLoading(true);
      await programRewardsService.deleteReward(deleteReward.id);
      setShowDeleteModal(false);
      setDeleteReward(null);
      fetchRewards();
    } catch (err) {
      console.error("Delete failed", err);
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     RENDER
  ======================= */
  return (
    <div className="min-h-screen text-white font-sans pt-24 relative overflow-hidden">
      {/* Dashboard Content */}
      <main className="px-16 py-6 space-y-8 relative z-10">
        {/* Header */}
        <div className="mb-6 py-4">
          <h1 className="text-5xl font-semibold text-black">Rewards</h1>
          <p className="text-2xl text-gray-600 mt-1">
            Manage your rewards program and special offers.
          </p>
        </div>

        <div className="text-white relative">

<div
  className="
  bg-gradient-to-br
  from-pink-500
  via-purple-700
  to-blue-600
  p-[1px]
  rounded-[30px]
  shadow-2xl
  "
>
  <div
    className="
    relative
    bg-white/95
    backdrop-blur-xl
    rounded-[30px]
    p-6
    overflow-hidden
    "
  >
    {/* Glow */}
    <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl" />

    {/* Header */}
    <div className="flex justify-between items-center mb-6">

      <div>

        <h2 className="text-3xl font-bold text-[#1e1b4b]">
          All Rewards
        </h2>

      </div>

      {/*
      <NeonGradientButton
        label="New Reward"
        icon={<Plus size={20} />}
        onClick={handleNew}
        className="px-8 py-4 text-xl"
      />
      */}

    </div>

    {/* Table */}

    <div className="overflow-x-auto rounded-2xl border border-purple-100">

      <table className="min-w-full">

        <thead>

          <tr className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white">

            <th className="text-left px-6 py-4 font-semibold">
              NAME
            </th>

            <th className="text-left px-6 py-4 font-semibold">
              TYPE
            </th>

            <th className="text-left px-6 py-4 font-semibold">
              DISCOUNT
            </th>

            <th className="text-left px-6 py-4 font-semibold">
              STATUS
            </th>

            <th className="text-left px-6 py-4 font-semibold">
              ACTIONS
            </th>

          </tr>

        </thead>

        <tbody>

          {loading ? (

            <tr>
              <td
                colSpan="5"
                className="text-center py-8 text-gray-500"
              >
                Loading...
              </td>
            </tr>

          ) : rewards.length === 0 ? (

            <tr>
              <td
                colSpan="5"
                className="text-center py-8 text-gray-500"
              >
                No rewards found
              </td>
            </tr>

          ) : (

            rewards.map((reward) => (

              <tr
                key={reward.reward_id}
                className="border-b border-purple-100 hover:bg-pink-50 transition-all duration-200"
              >

                <td className="px-6 py-4 text-lg font-medium text-[#1e1b4b]">
                  {reward.reward_title}
                </td>

                <td className="px-6 py-4 text-gray-600">
                  {reward.redemption_type}
                </td>

                <td className="px-6 py-4 text-gray-600">
                  {reward.required_stamps}
                </td>

                <td className="px-6 py-4">

                  <span
                    className={`px-4 py-1 rounded-full text-sm font-semibold ${
                      reward.reward_status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {reward.reward_status}
                  </span>

                </td>

                <td className="px-6 py-4">

                  <div className="flex gap-3">

                    <button
                      onClick={() => handleEdit(reward)}
                      className="
                      w-10
                      h-10
                      rounded-xl
                      bg-blue-100
                      text-blue-600
                      hover:bg-blue-600
                      hover:text-white
                      transition-all
                      flex
                      items-center
                      justify-center
                      "
                    >
                      <Edit size={18} />
                    </button>

                    <button
                      onClick={() => openDeleteModal(reward)}
                      className="
                      w-10
                      h-10
                      rounded-xl
                      bg-red-100
                      text-red-600
                      hover:bg-red-600
                      hover:text-white
                      transition-all
                      flex
                      items-center
                      justify-center
                      "
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  </div>

</div>

          {/* =======================
          ADD / EDIT MODAL
      ======================= */}
{showModal && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">

    <div
      className="
      bg-gradient-to-br
      from-pink-500
      via-purple-700
      to-blue-600
      p-[1px]
      rounded-[32px]
      shadow-2xl
      w-full
      max-w-xl
      "
    >
      <div
        className="
        relative
        bg-white/95
        backdrop-blur-xl
        rounded-[32px]
        p-8
        overflow-hidden
        "
      >

        {/* Glow */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl" />

        {/* Close Button */}
        <button
          onClick={() => setShowModal(false)}
          className="
          absolute
          top-6
          right-6
          w-10
          h-10
          rounded-xl
          bg-pink-100
          text-[#EC3186]
          hover:bg-[#EC3186]
          hover:text-white
          transition-all
          flex
          items-center
          justify-center
          "
        >
          <X size={20} />
        </button>

        {/* Header */}
        <span
          className="
          inline-flex
          px-4
          py-2
          rounded-full
          bg-gradient-to-r
          from-pink-100
          via-purple-100
          to-blue-100
          text-[#EC3186]
          text-sm
          font-semibold
          mb-4
          "
        >
          Rewards Management
        </span>

        <h2 className="text-3xl font-bold text-[#1e1b4b] mb-8">
          {isEditing ? "Edit Reward" : "Add Reward"}
        </h2>

        {/* Reward Name */}
        <div className="mb-5">
          <label className="block mb-2 text-sm font-semibold text-gray-700">
            Reward Name
          </label>

          <input
            name="reward_name"
            value={newReward.reward_name}
            onChange={handleRewardChange}
            placeholder="Reward name"
            className="
            w-full
            rounded-2xl
            border
            border-purple-200
            px-5
            py-4
            focus:outline-none
            focus:ring-2
            focus:ring-pink-400
            "
          />
        </div>

        {/* Discount */}
        <div className="mb-5">
          <label className="block mb-2 text-sm font-semibold text-gray-700">
            Discount
          </label>

          <input
            name="discount"
            value={newReward.discount}
            onChange={handleRewardChange}
            placeholder="Discount (e.g. 10%)"
            className="
            w-full
            rounded-2xl
            border
            border-purple-200
            px-5
            py-4
            focus:outline-none
            focus:ring-2
            focus:ring-pink-400
            "
          />
        </div>

        {/* Reward Type */}
        <div className="mb-5">
          <label className="block mb-2 text-sm font-semibold text-gray-700">
            Reward Type
          </label>

          <select
            name="reward_type"
            value={newReward.reward_type}
            onChange={handleRewardChange}
            className="
            w-full
            rounded-2xl
            border
            border-purple-200
            px-5
            py-4
            focus:outline-none
            focus:ring-2
            focus:ring-pink-400
            "
          >
            <option value="Discount">Discount</option>
            <option value="Gift">Gift</option>
            <option value="Coupon">Coupon</option>
          </select>
        </div>

        {/* Status */}
        <div className="mb-8">
          <label className="block mb-2 text-sm font-semibold text-gray-700">
            Status
          </label>

          <select
            name="status"
            value={newReward.status}
            onChange={handleRewardChange}
            className="
            w-full
            rounded-2xl
            border
            border-purple-200
            px-5
            py-4
            focus:outline-none
            focus:ring-2
            focus:ring-pink-400
            "
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {/* Button */}
        <NeonGradientButton
          label={isEditing ? "Save Changes" : "Add Reward"}
          onClick={handleSaveReward}
          className="w-full py-4 text-lg"
        />

      </div>
    </div>

  </div>
)}

          {/* =======================
          DELETE CONFIRM MODAL
      ======================= */}
{showDeleteModal && deleteReward && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">

    <div
      className="
      bg-gradient-to-br
      from-pink-500
      via-purple-700
      to-blue-600
      p-[1px]
      rounded-[32px]
      shadow-2xl
      w-full
      max-w-md
      "
    >
      <div
        className="
        relative
        bg-white/95
        backdrop-blur-xl
        rounded-[32px]
        p-8
        overflow-hidden
        "
      >

        {/* Glow */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-400/10 rounded-full blur-3xl" />

        {/* Close Button */}
        <button
          onClick={() => setShowDeleteModal(false)}
          className="
          absolute
          top-6
          right-6
          w-10
          h-10
          rounded-xl
          bg-pink-100
          text-[#EC3186]
          hover:bg-[#EC3186]
          hover:text-white
          transition-all
          flex
          items-center
          justify-center
          "
        >
          <X size={20} />
        </button>

        {/* Badge */}
        <div className="flex justify-center">

          <span
            className="
            inline-flex
            px-4
            py-2
            rounded-full
            bg-red-100
            text-red-600
            text-sm
            font-semibold
            mb-5
            "
          >
            Delete Confirmation
          </span>

        </div>

        {/* Heading */}
        <h2 className="text-3xl font-bold text-[#1e1b4b] text-center mb-5">
          Delete Reward
        </h2>

        {/* Message */}
        <p className="text-gray-500 text-lg text-center leading-8 mb-8">
          Are you sure you want to permanently delete
          <br />

          <span className="block mt-3 text-[#1e1b4b] font-bold text-xl">
            "{deleteReward.reward_name}"
          </span>

          <span className="block mt-3">
            This action cannot be undone.
          </span>
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">

          <button
            onClick={() => setShowDeleteModal(false)}
            className="
            px-8
            py-3
            rounded-2xl
            border-2
            border-purple-200
            text-gray-600
            font-semibold
            hover:bg-gray-50
            transition-all
            "
          >
            Cancel
          </button>

          <button
            onClick={confirmDelete}
            className="
            px-8
            py-3
            rounded-2xl
            bg-gradient-to-r
            from-red-500
            via-red-600
            to-red-700
            text-white
            font-semibold
            shadow-xl
            hover:scale-105
            transition-all
            duration-300
            "
          >
            Delete Reward
          </button>

        </div>

      </div>
    </div>

  </div>
)}
        </div>
      </main>
    </div>
  );
};

export default MerchantRewards;
