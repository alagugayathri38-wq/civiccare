
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "../components/AdminHeader";
import api from "../services/api";
import "../styles/Notifications.css";

function Notifications() {
    const [notifications, setNotifications] = useState([]);
    const navigate = useNavigate();
    const role = localStorage.getItem("role");
    const isAdmin = role === "ADMIN";

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {
        try {
            const role = localStorage.getItem("role");
            const userId = localStorage.getItem("userId");
            

            let response;

            if (role === "ADMIN") {
                response = await api.get("/notifications/admin");
            } else if (role === "CITIZEN") {
                if (!userId) {
                    console.error("Citizen userId not found");
                    setNotifications([]);
                    return;
                }

                response = await api.get(
                    `/notifications/user/${userId}`
                );
            } else {
                setNotifications([]);
                return;
            }

            if (!Array.isArray(response.data)) {
                console.error(
                    "Notifications API did not return an array:",
                    response.data
                );
                setNotifications([]);
                return;
            }

            const sortedNotifications = [...response.data].sort(
                (a, b) => Number(b.id) - Number(a.id)
            );

            const uniqueNotifications =
                sortedNotifications.filter(
                    (notification, index, array) =>
                        index ===
                        array.findIndex(
                            (item) =>
                                item.message === notification.message &&
                                item.complaintId === notification.complaintId &&
                                item.type === notification.type
                        )
                );

            setNotifications(uniqueNotifications);

            /*
             * CITIZEN PART
             * Kept unchanged.
             */
            if (
                role === "CITIZEN" &&
                sortedNotifications.length > 0
            ) {
                const latestNotificationId = Number(
                    sortedNotifications[0].id
                );

                localStorage.setItem(
                    "citizenLastViewedNotificationId",
                    String(latestNotificationId)
                );

                const unreadNotifications =
                    sortedNotifications.filter(
                        (notification) =>
                            notification.status === "UNREAD"
                    );

                for (const notification of unreadNotifications) {
                    try {
                        await api.put(
                            `/notifications/${notification.id}/read`
                        );
                    } catch (error) {
                        console.error(
                            "Could not mark citizen notification as read:",
                            error.response?.data ||
                                error.message
                        );
                    }
                }

                setNotifications((previous) =>
                    previous.map((notification) => ({
                        ...notification,
                        status: "READ",
                    }))
                );

                window.dispatchEvent(
                    new Event("notificationViewed")
                );

                window.dispatchEvent(
                    new Event("notificationRead")
                );
            }
        } catch (error) {
            console.error(
                "Notification loading error:",
                error.response?.data || error.message
            );

            setNotifications([]);
        }
    };

    const markAsRead = async (notificationId) => {
        try {
            await api.put(
                `/notifications/${notificationId}/read`
            );

            setNotifications((previous) =>
                previous.map((notification) =>
                    notification.id === notificationId
                        ? {
                              ...notification,
                              status: "READ",
                          }
                        : notification
                )
            );

            window.dispatchEvent(
                new Event("notificationRead")
            );
        } catch (error) {
            console.error(
                "Mark notification as read error:",
                error.response?.data || error.message
            );
        }
    };

    const handleNotificationClick = async (notification) => {
        try {
            const role = localStorage.getItem("role");

            /*
             * ADMIN PART
             *
             * Existing read functionality is preserved.
             * Only navigation is changed so that the Admin
             * opens the exact complaint related to the notification.
             */
            if (role === "ADMIN") {
                if (!notification.complaintId) {
                    console.error(
                        "Complaint ID missing:",
                        notification
                    );
                    return;
                }

                if (notification.status === "UNREAD") {
                    await markAsRead(notification.id);
                }

                navigate(`/admin/complaint/${notification.complaintId}`, {
    state: { fromNotifications: true }
});

                window.dispatchEvent(
                    new Event("notificationRead")
                );

                return;
            }

            /*
             * CITIZEN PART
             * Kept unchanged.
             */
            if (role === "CITIZEN") {
                if (!notification.complaintId) {
                    console.error(
                        "Complaint ID missing:",
                        notification
                    );
                    return;
                }

                navigate(`/complaint/${notification.complaintId}`, {
  state: { fromNotifications: true }
});

                return;
            }
        } catch (error) {
            console.error(
                "Notification click error:",
                error.response?.data || error.message
            );
        }
    };

    return (
        <>
            {/* ADMIN HEADER */}
            {isAdmin && <AdminHeader />}

            <div className="notifications-container">

                {/* Back to Dashboard removed */}

                <button
    type="button"
    className="back-dashboard-btn"
    onClick={() => navigate("/citizen")}
>
    ← Back to Dashboard
</button>

                <h1>Notifications</h1>

                {notifications.length === 0 ? (
                    <h3>No Notifications Available</h3>
                ) : (
                    notifications.map((notification) => (
                        <div
                            key={notification.id}
                            className="notification-card"
                            onClick={() =>
                                handleNotificationClick(
                                    notification
                                )
                            }
                        >
                            <h3>
                                {notification.message}
                            </h3>
                        </div>
                    ))
                )}

            </div>
        </>
    );
}

export default Notifications;

