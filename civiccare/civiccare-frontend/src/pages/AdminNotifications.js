import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "../components/AdminHeader";
import api from "../services/api";
import "../styles/Notifications.css";

function AdminNotifications() {
    const [notifications, setNotifications] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {
        try {
            const response = await api.get("/notifications/admin");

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
        } catch (error) {
            console.error(
                "Admin notification loading error:",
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

            navigate(
                `/admin/complaint/${notification.complaintId}`,
                {
                    state: {
                        fromNotifications: true,
                    },
                }
            );

            window.dispatchEvent(
                new Event("notificationRead")
            );
        } catch (error) {
            console.error(
                "Admin notification click error:",
                error.response?.data || error.message
            );
        }
    };

    return (
        <>
            <AdminHeader />

            <div className="notifications-container">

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

export default AdminNotifications;