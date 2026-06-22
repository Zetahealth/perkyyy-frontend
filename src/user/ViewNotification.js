import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Megaphone,
  Clock,
  Gift,
  Percent,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";

const iconMap = {
  campaign: <Megaphone className="w-6 h-6 text-purple-500" />,
  expiry: <Clock className="w-6 h-6 text-red-500" />,
  offer: <Percent className="w-6 h-6 text-green-500" />,
  reward: <Gift className="w-6 h-6 text-yellow-500" />,
  redeem: <CheckCircle2 className="w-6 h-6 text-blue-500" />,
  admin: <ShieldAlert className="w-6 h-6 text-indigo-500" />,
};

function ViewNotification() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const fetchNotification = async () => {
      try {
        // 🔌 Replace with real API later
        // const res = await userNotificationService.getNotificationById(id);
        // setNotification(res.data);

        // 🔥 Temporary Dummy Data
        setNotification({
          id,
          type: "campaign",
          title: "New Stamp Campaign Launched!",
          message:
            "Cafe Brew has launched a new Buy 5 Get 1 Free campaign. Start collecting stamps today and unlock exciting rewards!",
          createdAt: new Date(),
          read: true,
        });
      } catch (err) {
        console.error("Error fetching notification:", err);
      }
    };

    fetchNotification();
  }, [id]);

  if (!notification) return null;

  return (
    <div className="p-6 min-h-screen">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-indigo-600 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      <div className="bg-white rounded-2xl shadow p-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          {iconMap[notification.type]}
          <h2 className="text-2xl font-bold text-gray-800">
            {notification.title}
          </h2>
        </div>

        <p className="text-gray-600 leading-relaxed mb-6">
          {notification.message}
        </p>

        <div className="text-sm text-gray-400">
          Received just now
        </div>
      </div>
    </div>
  );
}

export default ViewNotification;
