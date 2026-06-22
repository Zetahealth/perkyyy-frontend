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
      setRewards(res?.rewards || []);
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
    <div className="min-h-screen bg-[#fcd600ff] text-white font-sans pt-24 relative overflow-hidden">
      {/* Dashboard Content */}
      <main className="px-16 py-6 space-y-8 relative z-10">
        {/* Header */}
        <div className="mb-6 py-4">
          <h1 className="text-5xl font-semibold text-white">Rewards</h1>
          <p className="text-2xl text-white mt-1">
            Manage your rewards program and special offers.
          </p>
        </div>
        <div className="text-white relative">
          <div className="bg-white shadow-sm rounded-xl p-6">
            <div className="flex justify-between mb-6">
              <h2 className="text-2xl font-semibold text-[#EC3186]">
                All Rewards
              </h2>
              {/* 
          <NeonGradientButton
            label="New Reward"
            icon={<Plus size={20} />}
            onClick={handleNew}
            className="px-8 py-4 text-xl"
          /> */}
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto text-black">
              <table className="min-w-full text-gray-700">
                <thead>
                  <tr className="border-b text-[#EC3186] text-xl">
                    <th className="text-left px-4 py-3">NAME</th>
                    <th className="text-left px-4 py-3">TYPE</th>
                    <th className="text-left px-4 py-3">DISCOUNT</th>
                    <th className="text-left px-4 py-3">STATUS</th>
                    <th className="text-left px-4 py-3">ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="text-center py-6">
                        Loading...
                      </td>
                    </tr>
                  ) : rewards.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-6 text-gray-500">
                        No rewards found
                      </td>
                    </tr>
                  ) : (
                    rewards.map((reward) => (
                      <tr key={reward.id} className="border-b">
                        <td className="px-4 py-3 text-lg">
                          {reward.name}
                        </td>
                        <td className="px-4 py-3 text-lg">
                          {reward.type}
                        </td>
                        <td className="px-4 py-3 text-lg">
                          {reward.discount}
                        </td>
                        <td className="px-4 py-3 text-lg">
                          <span
                            className={`px-3 py-1 rounded-full ${reward.status === "Active"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-600"
                              }`}
                          >
                            {reward.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 flex gap-4">
                          <button
                            onClick={() => handleEdit(reward)}
                            className="text-blue-600 hover:underline"
                          >
                            <Edit />
                          </button>
                          <button
                            onClick={() => openDeleteModal(reward)}
                            className="text-red-600 hover:underline"
                          >
                            <Trash2 />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* =======================
          ADD / EDIT MODAL
      ======================= */}
          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center text-black items-center z-50">
              <div className="bg-white rounded-xl p-6 w-full max-w-lg relative">
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute top-3 right-3"
                >
                  <X className="text-[#EC3186]" />
                </button>

                <h2 className="text-xl font-semibold mb-4 text-[#EC3186]">
                  {isEditing ? "Edit Reward" : "Add Reward"}
                </h2>

                <input
                  name="reward_name"
                  value={newReward.reward_name}
                  onChange={handleRewardChange}
                  placeholder="Reward name"
                  className="w-full border px-4 py-3 rounded mb-3"
                />

                <input
                  name="discount"
                  value={newReward.discount}
                  onChange={handleRewardChange}
                  placeholder="Discount (e.g. 10%)"
                  className="w-full border px-4 py-3 rounded mb-3"
                />

                <select
                  name="reward_type"
                  value={newReward.reward_type}
                  onChange={handleRewardChange}
                  className="w-full border px-4 py-3 rounded mb-3"
                >
                  <option value="Discount">Discount</option>
                  <option value="Gift">Gift</option>
                  <option value="Coupon">Coupon</option>
                </select>

                <select
                  name="status"
                  value={newReward.status}
                  onChange={handleRewardChange}
                  className="w-full border px-4 py-3 rounded mb-4"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>

                <NeonGradientButton
                  label={isEditing ? "Save Changes" : "Add Reward"}
                  onClick={handleSaveReward}
                  className="w-full py-3 text-xl"
                />
              </div>
            </div>
          )}

          {/* =======================
          DELETE CONFIRM MODAL
      ======================= */}
          {showDeleteModal && deleteReward && (
            <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
              <div className="bg-white rounded-xl p-6 w-full  max-w-md relative">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="absolute top-3 right-3"
                >
                  <X className="text-[#EC3186]" />
                </button>

                <h2 className="text-2xl text-center font-semibold text-red-600 mb-4">
                  Delete Reward
                </h2>

                <p className="text-gray-700 text-lg text-center mb-6">
                  Are you sure you want to delete{" "}<br />
                  <span className="font-semibold  text-gray-900">
                    “{deleteReward.reward_name}”
                  </span>
                  ?
                </p>

                <div className="flex justify-center items-center gap-4">
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="px-6 py-2 rounded-lg border text-gray-700"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={confirmDelete}
                    className="px-6 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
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
