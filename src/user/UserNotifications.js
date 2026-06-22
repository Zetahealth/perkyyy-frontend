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
    Square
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
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen text-black max-w-7xl mx-auto">

            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 pt-12">

                <div className="flex gap-3 items-center">
                    <Bell className="w-7 h-7 sm:w-9 sm:h-9 text-indigo-600" />
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                        Notifications
                    </h1>
                    {unreadCount > 0 && (
                        <span className="bg-red-500 text-white text-xs sm:text-sm px-2 sm:px-3 py-1 rounded-full">
                            {unreadCount} New
                        </span>
                    )}
                </div>

                <div className="flex gap-4 items-center">

                    {unreadCount > 0 && (
                        <button
                            onClick={markAllAsRead}
                            className="text-indigo-600 hover:underline"
                        >
                            Mark all as read
                        </button>
                    )}

                    {selected.length > 0 && (
                        <button
                            onClick={deleteSelected}
                            className="text-red-600 hover:underline"
                        >
                            Delete Selected ({selected.length})
                        </button>
                    )}
                </div>
            </div>

            {/* FILTER BAR */}
            <div className="flex justify-between items-center mb-6 flex-wrap">

                {/* LEFT SIDE — TABS */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {TABS.map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key)}
                            className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap ${activeTab === tab.key
                                ? "bg-indigo-600 text-white"
                                : "bg-white border text-gray-600 hover:bg-gray-100"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* RIGHT SIDE — FILTERS */}
                <div className="flex flex-wrap gap-3 items-center mt-3 sm:mt-0">

                    {/* Read Filter */}
                    <select
                        value={filterRead}
                        onChange={(e) => setFilterRead(e.target.value)}
                        className="border px-3 py-2 rounded-lg shadow-sm text-sm"
                    >
                        <option value="all">All</option>
                        <option value="read">Read</option>
                        <option value="unread">Unread</option>
                    </select>

                    {/* Sort */}
                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="border px-3 py-2 rounded-lg shadow-sm"
                    >
                        <option value="newest">Newest</option>
                        <option value="oldest">Oldest</option>
                    </select>

                </div>
            </div>


            {/* LIST */}
            <div className="space-y-6">

                {filteredNotifications.length === 0 ? (
                    <div className="bg-white p-6 sm:p-10 rounded-xl shadow text-center text-gray-500">
                        <Bell className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                        <p className="text-lg font-medium">No notifications yet</p>
                        <p className="text-sm text-gray-400">
                            You're all caught up! We'll notify you when something new arrives.
                        </p>
                    </div>
                ) : (

                    filteredNotifications.map((notification) => (
                        <div
                            key={notification.id}
                            className={`bg-white p-6 rounded-xl shadow transition ${!notification.read ? "border-l-4 border-indigo-600" : ""
                                }`}
                        >

                            {/* TOP ROW */}
                            <div className="flex flex-col sm:flex-row sm:justify-between gap-4">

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

                                    {iconMap[notification.type]}

                                    <div>
                                        <h3 className="text-base sm:text-lg font-semibold">
                                            {notification.title}
                                        </h3>
                                        <p>{notification.message}</p>
                                        <span className="text-xs text-gray-500">
                                            {notification.created_at
                                                ? formatDistanceToNow(new Date(notification.created_at), { addSuffix: true })
                                                : "Just now"}
                                        </span>
                                    </div>
                                </div>

                                {/* ACTION ICONS */}
                                <div className="flex gap-3 items-center flex-wrap">
                                    {/* <button
                                    onClick={() => toggleSelect(notification.id)}
                                >
                                    {selected.includes(notification.id)
                                        ? <CheckSquare />
                                        : <Square />}
                                </button> */}

                                    <button
                                        onClick={() =>
                                            notification.read
                                                ? markAsUnread(notification.id)
                                                : markAsRead(notification.id)
                                        }
                                        className="text-sm text-blue-600"
                                    >
                                        {notification.read ? "Mark Unread" : "Mark Read"}
                                    </button>

                                    <button
                                        onClick={() => deleteNotification(notification.id)}
                                        className="text-red-600"
                                    >
                                        <Trash2 size={18} />
                                    </button>

                                </div>
                            </div>

                            {/* EXPANDED SECTION */}

                            {expandedId === notification.id && (
                                <div className="mt-6 space-y-4 sm:space-y-6 border-t pt-4 sm:pt-6">

                                    {/* Business Card */}
                                    <p className="font-bold text-lg">
                                        {notification.details?.businessName || "Business"}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {notification.details?.address || "Address unavailable"}
                                    </p>

                                    <p className="text-sm">
                                        ⭐ {notification.details?.rating || "N/A"}
                                    </p>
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
                                                    className="bg-red-500 h-3 rounded-full"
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
                                                <span className="bg-gray-100 px-3 py-1 rounded font-mono">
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
                                    <div className="flex flex-wrap gap-4">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                window.open(
                                                    `https://www.google.com/maps?q=${notification.details.latitude},${notification.details.longitude}`
                                                );
                                            }}
                                            className="flex items-center gap-2 text-blue-600"
                                        >
                                            <MapPin size={16} />
                                            View Map
                                        </button>

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                window.location.href = `tel:${notification.details.contact}`;
                                            }}
                                            className="flex items-center gap-2 text-green-600"
                                        >
                                            <Phone size={16} />
                                            Call
                                        </button>
                                    </div>
                                </div>
                            )}

                        </div>
                    ))

                )}
            </div>
        </div>
    );
}

export default UserNotifications;
