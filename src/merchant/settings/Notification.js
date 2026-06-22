import React, { useState, useEffect } from "react";
import {
    Bell,
    Mail,
    Gift,
    AlertTriangle,
    BadgePercent,
    Info,
    X,
    Check,
    Star, User, MessageCircle, Lightbulb, Calendar,
    Users,
    TrendingUp,
    MessageSquare
} from "lucide-react";
import notificationService from "../../services/merchantNotificationService"
import FeedbackService from "../../services/feedbackService";

const Notification = () => {
    const [emailEnabled, setEmailEnabled] = useState(true);
    const [pushEnabled, setPushEnabled] = useState(false);
    const [activeTab, setActiveTab] = useState("compose");
    const [selectedRecipient, setSelectedRecipient] = useState("All customers");
    const [scheduleType, setScheduleType] = useState("now");

    // -------------------- API STATE --------------------
    const [subject, setSubject] = useState("");
    const [messageText, setMessageText] = useState("");
    const [specificUsers, setSpecificUsers] = useState("");
    const [scheduleDate, setScheduleDate] = useState("");
    const [scheduleTime, setScheduleTime] = useState("");
    const [apiNotifications, setApiNotifications] = useState([]);

    const [feedbackList, setFeedbackList] = useState([]);
    const [avgRating, setAvgRating] = useState(0);
    const [totalFeedbacks, setTotalFeedbacks] = useState(0);


    const notifications = [
        {
            id: 1,
            icon: <Users className="text-[#3b82f6]" size={32} />,
            title: "New Customer Joined Program",
            message:
                "Rahul Kumar joined your loyalty program and earned 50 welcome points.",
            time: "10 minutes ago",
            bg: "bg-[#eff6ff]",
            border: "border-[#3b82f6]",
        },
        {
            id: 2,
            icon: <Gift className="text-[#EC3186]" size={32} />,
            title: "Reward Redeemed Successfully",
            message:
                "Sneha Reddy redeemed a Free Coffee reward worth 120 points.",
            time: "1 hour ago",
            bg: "bg-[#fff4f6]",
            border: "border-[#EC3186]",
        },
        {
            id: 3,
            icon: <BadgePercent className="text-[#10b981]" size={32} />,
            title: "Promotion Notification Sent",
            message:
                "Your ‘Double Points Weekend’ promotion was sent to 245 customers.",
            time: "3 hours ago",
            bg: "bg-[#ecfdf5]",
            border: "border-[#10b981]",
        },
        {
            id: 4,
            icon: <Bell className="text-[#f59e0b]" size={32} />,
            title: "Bulk Notification Delivered",
            message:
                "Your festival offer notification was successfully delivered to all active members.",
            time: "5 hours ago",
            bg: "bg-[#fffbeb]",
            border: "border-[#f59e0b]",
        },

        {
            id: 5,
            icon: <Info className="text-gray-500" size={32} />,
            title: "Program Settings Updated",
            message:
                "Your loyalty program settings were updated successfully.",
            time: "5 days ago",
            bg: "bg-gray-50",
            border: "border-gray-200",
        },
    ];

    const getAudiencePayload = () => {
        switch (selectedRecipient) {
            case "Specific":
                return {
                    audience_type: "specific",
                    specific_users: specificUsers
                        .split(",")
                        .map((u) => u.trim())
                        .filter(Boolean),
                };

            case "Expiring points":
                return {
                    audience_type: "expiring_points",
                    specific_users: [],
                };

            case "Low points":
                return {
                    audience_type: "low_points",
                    specific_users: [],
                };

            case "All customers":
            default:
                return {
                    audience_type: "all",
                    specific_users: [],
                };
        }
    };

    const handleSendNotification = async () => {
        try {
            const audiencePayload = getAudiencePayload();

            const payload = {
                notification_message: {
                    notification_type: emailEnabled
                        ? "email"
                        : pushEnabled
                            ? "push"
                            : "email", // fallback

                    ...audiencePayload,

                    subject,
                    message: messageText,
                    schedule_datetime:
                        scheduleType === "later"
                            ? `${scheduleDate} ${scheduleTime}`
                            : "",
                },
            };

            console.log("📤 Sending Notification:", payload);

            await notificationService.createNotification(payload);

            alert("Notification sent successfully!");

            // reset form
            setSubject("");
            setMessageText("");
            setSpecificUsers("");
            setScheduleDate("");
            setScheduleTime("");
        } catch (error) {
            console.error("❌ Send Notification Error:", error);
        }
    };

    const getBusinessId = () => {
        try {
            const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
            const perkyyyUser = JSON.parse(localStorage.getItem("perkyyy_user") || "{}");

            return (
                currentUser?.business_id ||
                perkyyyUser?.user?.business_id ||
                localStorage.getItem("businessId")
            );
        } catch {
            return null;
        }
    };
    useEffect(() => {
        if (activeTab !== "feedback") return;

        const fetchFeedbacks = async () => {
            try {
                const userData = JSON.parse(localStorage.getItem("currentUser"));
                const businessId = userData?.business_id;

                if (!businessId) return;

                const res = await FeedbackService.getBusinessFeedbacks(businessId);

                console.log("⭐ Feedback API:", res);

                if (res?.success) {
                    setFeedbackList(res.feedbacks || []);
                    setAvgRating(res.average_rating || 0);
                    setTotalFeedbacks(res.total_feedbacks || 0);
                }
            } catch (err) {
                console.error("❌ Feedback fetch error:", err);
            }
        };

        fetchFeedbacks();
    }, [activeTab]);

    useEffect(() => {
        if (activeTab !== "history") return;

        const fetchHistory = async () => {
            try {
                const businessId = getBusinessId();

                if (!businessId) {
                    throw new Error("Business ID not found");
                }

                const res = await notificationService.getHistory(businessId);

                console.log("✅ Notification History:", res);

                const normalizedHistory = (res?.notifications || []).map((item) => ({
                    id: item.id,
                    title: item.stamp?.card_title || "New Notification",
                    message: item.message,
                    time: new Date(item.created_at).toLocaleString(),

                    icon: <Bell className="text-[#EC3186]" size={32} />,

                    bg: item.read ? "bg-white" : "bg-[#fff4f6]",
                    border: item.read ? "border-gray-100" : "border-[#EC3186]",

                    read: item.read,
                }));

                setApiNotifications(normalizedHistory);
            } catch (error) {
                console.error("❌ History API Error:", error);
            }
        };

        fetchHistory();
    }, [activeTab]);

    return (
        <div className="min-h-screen  text-white font-sans pt-32 px-12 relative overflow-hidden">


            {/* Dashboard Content */}
            <div className="justify-center px-8 relative z-10 py-6">
                <div className="pb-2">
                    <h1 className="text-5xl font-bold text-[#EC3186] mb-2">
                        Notification Center
                    </h1>

                    <p className="text-xl text-gray-600">
                        Create campaigns, send notifications and monitor customer engagement.
                    </p>

                </div>

                {/* Notification Preferences */}
                <div className="flex  gap-6 items-center mb-8">
                    <div className="justify-between items-center
                                    bg-gradient-to-br
                                    from-pink-500
                                    via-purple-700
                                    to-blue-600
                                    p-[1px]
                                    rounded-3xl
                                    shadow-2xl
                                    ">
                        <div className="
                                        bg-white/95
                                        backdrop-blur-xl
                                        p-6
                                        rounded-3xl
                                        flex
                                        justify-between
                                        items-center
                                        ">
                            <span className="flex items-center gap-3">
                                <span className="p-2 rounded-lg">
                                    <Mail className="text-[#EC3186] w-10 h-10" />
                                </span>
                                <span className="text-[#001e5aff] text-3xl ">
                                    Email Notifications
                                </span>
                            </span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={emailEnabled}
                                    onChange={() => {
                                        setEmailEnabled(true);
                                        setPushEnabled(false);
                                    }}
                                />

                                <div
                                    className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:bg-blue-500 
                                    after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
                                    after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 
                                    after:transition-all peer-checked:after:translate-x-full"
                                ></div>
                            </label>
                        </div>
                    </div>

                    <div className=" 
                                    bg-gradient-to-br
                                    from-pink-500
                                    via-purple-700
                                    to-blue-600
                                    p-[1px]
                                    rounded-3xl
                                    shadow-2xl
                                    ">
                        <div className="
                                        bg-white/95
                                        backdrop-blur-xl
                                        p-6
                                        rounded-3xl
                                        flex
                                        justify-between
                                        items-center
                                        ">
                            <span className="flex items-center gap-3">
                                <span className="p-2 rounded-lg">
                                    <Bell className="text-[#EC3186] w-10 h-10" />
                                </span>
                                <span className="text-[#001e5aff] text-3xl ">
                                    Push Notifications
                                </span>
                            </span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={pushEnabled}
                                    onChange={() => {
                                        setPushEnabled(true);
                                        setEmailEnabled(false);
                                    }}
                                />

                                <div
                                    className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:bg-blue-500 
                                    after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
                                    after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 
                                    after:transition-all peer-checked:after:translate-x-full"
                                ></div>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-white mb-6 mt-10">
                    {["compose", "history", "feedback"].map((tab) => (
                        <button
                            key={tab}
                            className={`px-6 py-3 text-2xl font-semibold transition ${activeTab === tab
                                ? "text-[#001e5aff] border-b-4 border-[#001e5aff] bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white rounded-t-xl"
                                : "text-[#1e1b4b] hover:bg-purple-50  rounded-t-xl"
                                }`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab === "compose"
                                ? "Compose"
                                : tab === "history"
                                    ? "History"
                                    : "Feedback"}
                        </button>
                    ))}
                </div>

                {activeTab === "compose" && (
                    <>
                        {/* Recipients */}
                        <div className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
mb-8
">
                            <div className="
    bg-white/95
    backdrop-blur-xl
    p-8
    rounded-3xl
    text-[#1e1b4b]
    ">
                                <h2 className="text-3xl font-bold mb-6">Recipients</h2>

                                {/* Buttons */}
                                <div className="flex flex-wrap gap-4 mb-6">
                                    {["All customers", "Expiring points", "Low points", "Specific"].map(
                                        (option) => (
                                            <button
                                                key={option}
                                                onClick={() => setSelectedRecipient(option)}
                                                className={`px-6 py-3 text-xl rounded-lg font-medium border transition ${selectedRecipient === option
                                                    ? "bg-[#EC3186] text-white border-[#EC3186]"
                                                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                                                    }`}
                                            >
                                                {option}
                                            </button>
                                        )
                                    )}
                                </div>

                                {/* Dynamic content for each recipient type */}
                                {selectedRecipient === "Specific" && (
                                    <div className="mt-4">
                                        <label className="block mb-2 text-xl font-medium">
                                            Enter specific users
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Enter emails or user IDs"
                                            value={specificUsers}
                                            onChange={(e) => setSpecificUsers(e.target.value)}
                                            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:ring-2 focus:ring-[#EC3186] outline-none"
                                        />

                                        <p className="text-gray-500 mt-2 text-lg">
                                            Separate multiple emails/IDs with commas.
                                        </p>
                                    </div>
                                )}

                                {selectedRecipient === "Expiring points" && (
                                    <p className="text-gray-600 text-lg">
                                        This will notify all users whose points are about to expire.
                                    </p>
                                )}

                                {selectedRecipient === "Low points" && (
                                    <p className="text-gray-600 text-lg">
                                        This will notify users who have low point balances.
                                    </p>
                                )}

                                {selectedRecipient === "All customers" && (
                                    <p className="text-gray-600 text-lg">
                                        This notification will go to all customers in your database.
                                    </p>
                                )}
                            </div>
                        </div>


                        {/* Notification Details */}
                        <div className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
mb-8
">
                            <div className="
    bg-white/95
    backdrop-blur-xl
    p-8
    rounded-3xl
    text-[#1e1b4b]
    ">
                                <h2 className="text-3xl font-bold text-[#1e1b4b]">Notification Details</h2>
                                <div className="mb-6">
                                    <label className="block text-xl mb-2">Subject</label>
                                    <input
                                        type="text"
                                        placeholder="Enter subject"
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#EC3186] outline-none text-gray-800"
                                    />

                                </div>
                                <div>
                                    <label className="block text-xl mb-2">Message</label>
                                    <textarea
                                        placeholder="Compose your message here"
                                        rows="5"
                                        value={messageText}
                                        onChange={(e) => setMessageText(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#EC3186] outline-none text-gray-800"
                                    />

                                </div>
                            </div>
                        </div>

                        {/* Scheduling */}
                        <div className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
mb-8
">
                            <div className="
    bg-white/95
    backdrop-blur-xl
    p-8
    rounded-3xl
    text-[#1e1b4b]
    ">
                                <h2 className="text-3xl font-bold mb-6">Scheduling</h2>

                                {/* Toggle Buttons */}
                                <div className="flex gap-4 mb-8">
                                    <button
                                        onClick={() => setScheduleType("now")}
                                        className={`px-6 py-3 rounded-lg text-lg font-medium border transition-all ${scheduleType === "now"
                                            ? "bg-[#EC3186] text-white border-[#001e5aff]"
                                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                                            }`}
                                    >
                                        Send now
                                    </button>

                                    <button
                                        onClick={() => setScheduleType("later")}
                                        className={`px-6 py-3 rounded-lg text-lg font-medium border transition-all ${scheduleType === "later"
                                            ? "bg-[#EC3186] text-white border-[#001e5aff]"
                                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                                            }`}
                                    >
                                        Schedule for later
                                    </button>
                                </div>

                                {/* Date and Time Inputs */}
                                {scheduleType === "later" && (
                                    <div className="flex flex-col sm:flex-row gap-6">
                                        <div className="flex-1">
                                            <label className="block text-lg font-medium text-gray-700 mb-2">
                                                Date
                                            </label>
                                            <input
                                                type="date"
                                                value={scheduleDate}
                                                onChange={(e) => setScheduleDate(e.target.value)}
                                                className="w-full border border-gray-300 rounded-xl px-4 py-3"
                                            />


                                        </div>

                                        <div className="flex-1">
                                            <label className="block text-lg font-medium text-gray-700 mb-2">
                                                Time
                                            </label>
                                            <input
                                                type="time"
                                                value={scheduleTime}
                                                onChange={(e) => setScheduleTime(e.target.value)}
                                                className="w-full border border-gray-300 rounded-xl px-4 py-3"
                                            />

                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>


                        {/* Send Button */}
                        <div className="flex justify-end">
                            <button
                                onClick={handleSendNotification}
                                className="
                                 border-2 border-[#EC3186]
    bg-white/95
    backdrop-blur-xl
    p-4
    rounded-3xl
    text-[#1e1b4b]
    text-xl 
    ">

                                Send Notification
                            </button>
                        </div>
                    </>
                )}
                {/* ================= HISTORY ================= */}
                {activeTab === "history" && (
                    <div className="mt-10">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-4xl font-semibold text-black">
                                Your Notifications
                            </h3>
                            <button className="text-3xl text-[#EC3186] hover:underline">
                                Mark all as read
                            </button>
                        </div>

                        <div className="flex flex-col gap-3">
                            {(apiNotifications.length ? apiNotifications : notifications).map((item) => (

                                <div
                                    key={item.id}
                                    className={`bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-xl ${item.bg} ${item.border}`}
                                >
                                    <div className="
bg-white/95
backdrop-blur-xl
rounded-3xl
p-6
flex
items-start
gap-4
">
                                    <div className="flex-shrink-0">{item.icon}</div>
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-xl text-gray-900 mb-1">
                                            {item.title}
                                        </h4>
                                        <p className="text-lg text-gray-600">{item.message}</p>
                                        <p className="text-md text-gray-400 mt-1">{item.time}</p>
                                    </div>
                                    {item.id === 1 ? (
                                        <X size={24} className="text-red-400 cursor-pointer" />
                                    ) : (
                                        <Check size={24} className="text-green-400" />
                                    )}
                                </div>
                                </div>
                            ))}
                        </div>
                    </div>

                )}
                {activeTab === "feedback" && (
                    <div className="mt-10">

                        {/* Header */}
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-4xl font-semibold text-black flex items-center gap-2">
                                <MessageCircle className="w-8 h-8 text-[#EC3186]" />
                                Customer Feedback
                            </h3>

                            <div className="text-black text-xl font-semibold flex items-center gap-2">
                                <Star className="w-8 h-8 fill-yellow-400 text-pink-600 " />
                                {avgRating} ({totalFeedbacks} reviews)
                            </div>
                        </div>

                        {/* Feedback List */}
                        {feedbackList.length === 0 ? (
                            <div className="text-gray-300 text-xl">
                                No feedback available
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">

                                {feedbackList.map((fb) => (
                                    <div
                                        key={fb.id}
                                       className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-xl
"
                                    >
<div className="
bg-white/95
backdrop-blur-xl
rounded-3xl
p-6
">
                                        {/* Top Row */}
                                        <div className="flex justify-between items-center">
                                            <h4 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                                                <User className="w-5 h-5 text-gray-500" />
                                                {fb.user_name || "Anonymous User"}
                                            </h4>

                                            <span className="flex items-center gap-1 text-[#EC3186] font-bold text-lg">
                                                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                                {fb.rating}/5
                                            </span>
                                        </div>

                                        {/* Feedback */}
                                        <p className="text-gray-700 text-lg flex items-start gap-2">
                                            <MessageCircle className="w-5 h-5 text-[#EC3186] mt-1" />
                                            {fb.feedback}
                                        </p>

                                        {/* Suggestion */}
                                        {fb.suggestion && (
                                            <p className="text-sm text-gray-500 flex items-start gap-2">
                                                <Lightbulb className="w-4 h-4 text-yellow-500 mt-1" />
                                                {fb.suggestion}
                                            </p>
                                        )}

                                        {/* Date */}
                                        <p className="text-sm text-gray-400 flex items-center gap-2">
                                            <Calendar className="w-4 h-4" />
                                            {new Date(fb.created_at).toLocaleString()}
                                        </p>

                                    </div>
                                    </div>
                                ))}

                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notification;
