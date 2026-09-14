import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Notifications.css";

function CitizenNotifications() {
    const [notifications, setNotifications] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {
        try {
            const userId = localStorage.getItem("userId");

            if (!userId) {
                console.error("Citizen userId not found");
                setNotifications([]);
                return;
            }

            const response = await api.get(
                `/notifications/user/${userId}`
            );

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

            if (sortedNotifications.length > 0) {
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
                "Citizen notification loading error:",
                error.response?.data || error.message
            );

            setNotifications([]);
        }
    };

    const handleNotificationClick = (notification) => {
        try {
            if (!notification.complaintId) {
                console.error(
                    "Complaint ID missing:",
                    notification
                );
                return;
            }

            navigate(
                `/complaint/${notification.complaintId}`,
                {
                    state: {
                        fromNotifications: true,
                    },
                }
            );
        } catch (error) {
            console.error(
                "Citizen notification click error:",
                error.response?.data || error.message
            );
        }
    };

    return (
        <div className="notifications-container citizen-notifications-container">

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
    );
}

export default CitizenNotifications;