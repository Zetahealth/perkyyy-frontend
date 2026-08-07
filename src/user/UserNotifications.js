import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
    Bell,
    Gift,
    Clock,
    Megaphone,
    ShieldAlert,
    CheckCircle2,
    Percent,
    Filter,
    MapPin,
    Phone,
    Copy,
    Trash2,
    CheckSquare,
    Square,
    Star
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import NotificationService from "../services/userService/notificationService";

const TABS = [
    { key: "all", label: "All" },
    { key: "campaign", label: "Campaigns" },
    { key: "expiry", label: "Expiry" },
    { key: "offer", label: "Offers" },
    { key: "reward", label: "Rewards" },
    { key: "redeem", label: "Redeems" },
    { key: "admin", label: "Admin" },
];

const iconMap = {
    campaign: <Megaphone className="w-8 h-8 text-purple-500" />,
    expiry: <Clock className="w-8 h-8 text-red-500" />,
    offer: <Percent className="w-8 h-8 text-green-500" />,
    reward: <Gift className="w-8 h-8 text-yellow-500" />,
    redeem: <CheckCircle2 className="w-8 h-8 text-blue-500" />,
    admin: <ShieldAlert className="w-8 h-8 text-indigo-500" />,
};

function UserNotifications() {

    const navigate = useNavigate();

    const [notifications, setNotifications] = useState([]);
    const [activeTab, setActiveTab] = useState("all");
    const [expandedId, setExpandedId] = useState(null);
    const [selected, setSelected] = useState([]);
    const [filterRead, setFilterRead] = useState("all");
    const [sortOrder, setSortOrder] = useState("newest");

    const formatPHP = (amount) =>
        new Intl.NumberFormat("en-PH", {
            style: "currency",
            currency: "PHP",
        }).format(amount);

    const daysRemaining = (date) => {
        const diff = new Date(date) - new Date();
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
    };

    let userId = null;

    try {
        const storedUser = localStorage.getItem("currentUser");
        const currentUser = storedUser ? JSON.parse(storedUser) : null;

        userId = currentUser?.id;

        console.log("👤 Current user:", currentUser);

    } catch (error) {
        console.error("❌ Failed to parse currentUser:", error);
    }


    useEffect(() => {

        const fetchNotifications = async () => {

            if (!userId) {
                console.error("❌ User ID missing");
                return;
            }

            try {

                console.log("📡 Fetching notifications...");

                const response = await NotificationService.getUserNotifications(userId);

                console.log("✅ Notifications response:", response);

                const currentUser = JSON.parse(
                    localStorage.getItem("currentUser") || "{}"
                );

                const currentUserId = currentUser?.id;

                const filteredNotifications = (response.notifications || []).filter(
                    (notification) => Number(notification.user_id) === Number(currentUserId)
                );

                console.log(
                    `🔔 Filtered Notifications for User ${currentUserId}:`,
                    filteredNotifications
                );

                setNotifications(filteredNotifications);

            } catch (error) {

                console.error("❌ Failed to fetch notifications:", error);

            }
        };

        fetchNotifications();

    }, [userId]);



    /* ===============================
       FILTER + SORT LOGIC
    =============================== */

    const filteredNotifications = useMemo(() => {

        let data = [...notifications];

        if (activeTab !== "all") {
            data = data.filter((n) => n.type === activeTab);
        }

        if (filterRead === "read") {
            data = data.filter((n) => n.read);
        }

        if (filterRead === "unread") {
            data = data.filter((n) => !n.read);
        }

        if (sortOrder === "newest") {
            data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } else {
            data.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        }

        return data;

    }, [notifications, activeTab, filterRead, sortOrder]);

    /* ===============================
       ACTION FUNCTIONS
    =============================== */

    const markAsRead = async (id) => {

        try {

            console.log("📡 Marking notification as read:", id);

            await NotificationService.markRead(id);

            setNotifications((prev) =>
                prev.map((n) => (n.id === id ? { ...n, read: true } : n))
            );

        } catch (error) {

            console.error("❌ Mark read failed:", error);

        }
    };

    const markAsUnread = async (id) => {

        try {

            console.log("📡 Marking notification as unread:", id);

            await NotificationService.markUnread(id);

            setNotifications((prev) =>
                prev.map((n) => (n.id === id ? { ...n, read: false } : n))
            );

        } catch (error) {

            console.error("❌ Mark unread failed:", error);

        }
    };

    const markAllAsRead = async () => {

        try {

            console.log("📡 Marking all notifications as read");

            const unread = notifications.filter(n => !n.read);

            for (const notification of unread) {

                await NotificationService.markRead(notification.id);

            }

            setNotifications((prev) =>
                prev.map((n) => ({ ...n, read: true }))
            );

        } catch (error) {

            console.error("❌ Mark all read failed:", error);

        }
    };

    const deleteNotification = async (id) => {

        try {

            console.log("📡 Deleting notification:", id);

            await NotificationService.deleteNotification(id);

            setNotifications((prev) =>
                prev.filter((n) => n.id !== id)
            );

        } catch (error) {

            console.error("❌ Delete notification failed:", error);

        }
    };

    const deleteSelected = () => {
        setNotifications((prev) =>
            prev.filter((n) => !selected.includes(n.id))
        );
        setSelected([]);
    };

    const toggleSelect = (id) => {
        if (selected.includes(id)) {
            setSelected(selected.filter((s) => s !== id));
        } else {
            setSelected([...selected, id]);
        }
    };

    const unreadCount = notifications.filter((n) => !n.read).length;

    return (
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen text-black max-w-8xl mx-auto mx-16">

            {/* HEADER */}
            <div className="flex flex-row sm:flex-row sm:justify-between  gap-4 mb-6 pt-12">

                {/* Left */}

                <div className="flex items-center gap-6">



                    <Bell className="w-10 h-10 text-purple-700" />


                    <div>

                        <h1 className="text-5xl font-bold text-[#1e1b4b]">
                            Notifications
                        </h1>


                    </div>
                    <div className="flex gap-4 flex-wrap">

                        <div
                            className="
          bg-gradient-to-br
          from-pink-500
          via-purple-700
          to-blue-600
          p-[1px]
          rounded-3xl
          "
                        >

                            <div
                                className=" flex flex-row
            bg-white/95
            backdrop-blur-xl
            rounded-3xl
            px-5
            py-2
            text-center
            min-w-[100px]
            "
                            >

                                <p className="text-gray-500 text-xl">
                                    Total:
                                </p>

                                <h2 className="text-xl font-bold text-[#1e1b4b]">
                                    {unreadCount}
                                </h2>

                            </div>

                        </div>

                    </div>


                </div>

                {/* Right */}
                <div className="flex flex-wrap gap-4 ">

                    {unreadCount > 0 && (

                        <button
                            onClick={markAllAsRead}
                            className="
          px-7
          py-3.5
          rounded-2xl
          font-semibold
          text-white
          bg-gradient-to-r
          from-pink-500
          via-purple-700
          to-blue-600
          shadow-xl
          hover:scale-105
          transition-all
          "
                        >

                            Mark All Read

                        </button>

                    )}

                    {selected.length > 0 && (

                        <button
                            onClick={deleteSelected}
                            className="
          px-7
          py-3.5
          rounded-2xl
          bg-red-500
          text-white
          shadow-xl
          hover:bg-red-600
          transition-all
          "
                        >

                            Delete Selected ({selected.length})

                        </button>

                    )}

                </div>


            </div>

            {/* ===================== FILTER TOOLBAR ===================== */}

            <div
                className="
  bg-gradient-to-br
  from-pink-500
  via-purple-700
  to-blue-600
  p-[1px]
  rounded-[28px]
  shadow-2xl
  mb-8
  "
            >

                <div
                    className="
    bg-white/95
    backdrop-blur-xl
    rounded-[28px]
    p-6
    "
                >

                    <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">

                        {/* LEFT SIDE */}

                        <div className="flex flex-wrap gap-3">

                            {TABS.map((tab) => (

                                <button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`
            px-6
            py-3
            rounded-2xl
            font-semibold
            transition-all
            duration-300
            whitespace-nowrap

            ${activeTab === tab.key
                                            ? `
                bg-gradient-to-r
                from-pink-500
                via-purple-700
                to-blue-600
                text-white
                shadow-xl
                hover:scale-105
                `
                                            : `
                bg-white
                border
                border-purple-100
                text-[#1e1b4b]
                hover:bg-purple-50
                hover:shadow-lg
                `
                                        }

            `}
                                >

                                    {tab.label}

                                </button>

                            ))}

                        </div>

                        {/* RIGHT SIDE */}

                        <div className="flex flex-wrap gap-4">

                            {/* Read Filter */}

                            <div
                                className="
          bg-gradient-to-r
          from-pink-50
          via-purple-50
          to-blue-50
          border
          border-purple-100
          rounded-2xl
          px-4
          py-3
          shadow-sm
          "
                            >

                                <select
                                    value={filterRead}
                                    onChange={(e) => setFilterRead(e.target.value)}
                                    className="
            bg-transparent
            outline-none
            text-[#1e1b4b]
            font-medium
            cursor-pointer
            "
                                >

                                    <option value="all">
                                        All Notifications
                                    </option>

                                    <option value="read">
                                        Read
                                    </option>

                                    <option value="unread">
                                        Unread
                                    </option>

                                </select>

                            </div>

                            {/* Sort */}

                            <div
                                className="
          bg-gradient-to-r
          from-pink-50
          via-purple-50
          to-blue-50
          border
          border-purple-100
          rounded-2xl
          px-4
          py-3
          shadow-sm
          "
                            >

                                <select
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(e.target.value)}
                                    className="
            bg-transparent
            outline-none
            text-[#1e1b4b]
            font-medium
            cursor-pointer
            "
                                >

                                    <option value="newest">
                                        Newest First
                                    </option>

                                    <option value="oldest">
                                        Oldest First
                                    </option>

                                </select>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* LIST */}
            <div className="space-y-6">

                {filteredNotifications.length === 0 ? (
                    <div
                        className="
bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border
border-purple-100
rounded-[32px]
p-12
text-center
shadow-xl
"
                    >

                        <div
                            className="
mx-auto
w-20
h-20
rounded-3xl
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
flex
items-center
justify-center
shadow-xl
mb-6
"
                        >

                            <Bell className="w-10 h-10 text-white" />

                        </div>

                        <h3 className="text-3xl font-bold text-[#1e1b4b]">
                            No Notifications
                        </h3>

                        <p className="text-gray-500 mt-3 text-lg">
                            You're all caught up. New notifications will appear here.
                        </p>

                    </div>
                ) : (

                    filteredNotifications.map((notification) => (
                        <div
                            key={notification.id}
                            className={`
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-[30px]
shadow-2xl
hover:shadow-purple-300/40
hover:scale-[1.01]
transition-all
duration-300

${!notification.read ? "border-l-4 border-indigo-600" : ""
                                }`}
                        >
                            <div
                                className="
bg-white/95
backdrop-blur-xl
rounded-[30px]
p-6
relative
overflow-hidden
"
                            >

                                {/* TOP ROW */}
                                <div className="relative flex flex-col lg:flex-row justify-between gap-6">

                                    <div
                                        onClick={() => {
                                            setExpandedId(
                                                expandedId === notification.id
                                                    ? null
                                                    : notification.id
                                            );
                                            if (!notification.read)
                                                markAsRead(notification.id);
                                        }}
                                        className="flex gap-3 sm:gap-4 cursor-pointer flex-1"
                                    >

                                        <div
                                            className="
w-16
h-16
rounded-2xl
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
flex
items-center
justify-center
shadow-xl
flex-shrink-0
"
                                        >

                                            {React.cloneElement(
                                                iconMap[notification.type] || <Bell />,
                                                {
                                                    className: "w-8 h-8 text-white"
                                                }
                                            )}

                                        </div>

                                        <div className="flex-1">

                                            <div className="flex items-center gap-3 flex-wrap">

                                                <h3 className="text-2xl font-bold text-[#1e1b4b]">
                                                    {notification.title}
                                                </h3>

                                                {!notification.read && (

                                                    <span
                                                        className="
px-3
py-1
rounded-full
bg-red-500
text-white
text-xs
font-semibold
"
                                                    >

                                                        NEW

                                                    </span>

                                                )}

                                            </div>

                                            <p className="text-gray-600 mt-3 leading-7">
                                                {notification.message}
                                            </p>

                                            <p className="text-gray-400 mt-4">
                                                {notification.created_at
                                                    ? formatDistanceToNow(
                                                        new Date(notification.created_at),
                                                        { addSuffix: true }
                                                    )
                                                    : "Just now"}
                                            </p>

                                        </div>
                                    </div>

                                    {/* ACTION ICONS */}
                                  <div className="flex gap-3">

  <button
    onClick={() =>
      notification.read
        ? markAsUnread(notification.id)
        : markAsRead(notification.id)
    }
    className="
      h-12
      px-6
      rounded-xl
      font-semibold
      bg-gradient-to-r
      from-blue-500
      to-indigo-600
      text-white
      shadow-lg
      hover:scale-105
      transition-all
      flex
      items-center
      justify-center
    "
  >
    {notification.read ? "Unread" : "Read"}
  </button>

  <button
    onClick={() => deleteNotification(notification.id)}
    className="
      h-12
      w-12
      rounded-xl
      bg-red-100
      text-red-600
      hover:bg-red-500
      hover:text-white
      transition-all
      shadow-lg
      flex
      items-center
      justify-center
    "
  >
    <Trash2 size={20} />
  </button>

</div>
                                </div>

                                {/* EXPANDED SECTION */}

                                {expandedId === notification.id && (
                                    <div
                                        className="
mt-8
bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border
border-purple-100
rounded-3xl
p-6
space-y-6
"
                                    >

                                        {/* Business Card */}
                                        <div
                                            className="
bg-white
rounded-2xl
p-5
shadow-md
"
                                        >

                                            <h3 className="text-xl font-bold text-[#1e1b4b]">

                                                {notification.details?.businessName || "Business"}

                                            </h3>

                                            <div className="mt-4 space-y-3">

                                                <div className="flex items-center gap-3">

                                                    <MapPin className="text-pink-500" />

                                                    <span>

                                                        {notification.details?.address}

                                                    </span>

                                                </div>

                                                <div className="flex items-center gap-3">

                                                    <Star className="fill-yellow-400 text-yellow-400" />

                                                    <span>

                                                        {notification.details?.rating}

                                                    </span>

                                                </div>

                                            </div>

                                        </div>
                                        {/* Campaign */}
                                        {notification.type === "campaign" && (
                                            <div>
                                                <img
                                                    src={notification.details.bannerImage}
                                                    alt=""
                                                    className="rounded-lg h-40 sm:h-48 w-full object-cover"
                                                />
                                                <p className="mt-3">
                                                    {notification.details.description}
                                                </p>
                                                <p>
                                                    Valid until{" "}
                                                    {notification.details.endDate}
                                                </p>
                                            </div>
                                        )}

                                        {/* Expiry */}
                                        {notification.type === "expiry" && (
                                            <div>
                                                <p>
                                                    Reward:{" "}
                                                    {notification.details.reward}
                                                </p>
                                                <p>
                                                    Value:{" "}
                                                    {formatPHP(
                                                        notification.details
                                                            .rewardValue
                                                    )}
                                                </p>
                                                <div className="w-full bg-gray-200 h-3 rounded-full mt-2">
                                                    <div
                                                        className="
h-3
rounded-full
bg-gradient-to-r
from-pink-500
via-purple-700
to-blue-600
"
                                                        style={{
                                                            width: `${(notification.details.currentStamps /
                                                                notification.details.requiredStamps) *
                                                                100}%`,
                                                        }}
                                                    />
                                                </div>
                                                <p className="text-sm mt-1">
                                                    {notification.details.currentStamps} /{" "}
                                                    {notification.details.requiredStamps}
                                                </p>
                                                <p className="text-red-600 mt-2">
                                                    {daysRemaining(
                                                        notification.details.expiryDate
                                                    )}{" "}
                                                    days left
                                                </p>
                                            </div>
                                        )}

                                        {/* Offer */}
                                        {notification.type === "offer" && (
                                            <div>
                                                <p>
                                                    {notification.details.description}
                                                </p>
                                                <div className="flex gap-3 mt-2">
                                                    <span className="
bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border
border-purple-100
px-4
py-3
rounded-xl
font-mono
">
                                                        {
                                                            notification.details
                                                                .couponCode
                                                        }
                                                    </span>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            navigator.clipboard.writeText(
                                                                notification.details
                                                                    .couponCode
                                                            );
                                                        }}
                                                        className="text-sm text-indigo-600"
                                                    >
                                                        Copy
                                                    </button>
                                                </div>
                                            </div>
                                        )}

                                        {/* Actions */}
                                        <div className="grid md:grid-cols-2 gap-4">

                                            <button
                                                className="
py-3
rounded-2xl
font-semibold
bg-gradient-to-r
from-pink-500
via-purple-700
to-blue-600
text-white
shadow-xl
hover:scale-105
transition-all
flex
justify-center
items-center
gap-2
"
                                            >

                                                <MapPin />

                                                View Map

                                            </button>

                                            <button
                                                className="
py-3
rounded-2xl
font-semibold
bg-gradient-to-r
from-blue-500
to-indigo-600
text-white
shadow-xl
hover:scale-105
transition-all
flex
justify-center
items-center
gap-2
"
                                            >

                                                <Phone />

                                                Call Merchant

                                            </button>

                                        </div>
                                    </div>
                                )}

                            </div>
                        </div>
                    ))

                )}
            </div>
        </div>
    );
}

export default UserNotifications;
