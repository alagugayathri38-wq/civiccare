import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  FaHome,
  FaClipboardList,
  FaUsers,
  FaBell,
  FaChartBar,
  FaUserCircle,
} from "react-icons/fa";

import api from "../services/api";
import "../styles/AdminHeader.css";

function AdminHeader() {
  const location = useLocation();
  const [hasUnread, setHasUnread] = useState(false);

  const loadUnreadNotifications = async () => {
    try {
      const role = localStorage.getItem("role");
      const userId = localStorage.getItem("userId");

      if (role === "ADMIN") {
        const response = await api.get(
          "/notifications/admin/unread"
        );

        setHasUnread(Boolean(response.data));
        return;
      }

      if (role === "CITIZEN") {
        if (!userId) {
          setHasUnread(false);
          return;
        }

        const response = await api.get(
          `/notifications/user/${userId}/unread`
        );

        setHasUnread(Boolean(response.data));
        return;
      }

      setHasUnread(false);
    } catch (error) {
      console.error(
        "Header Notification Error:",
        error.response?.data || error.message
      );

      setHasUnread(false);
    }
  };

  useEffect(() => {
    loadUnreadNotifications();

    const handleNotificationRead = () => {
      loadUnreadNotifications();
    };

    const handleNotificationViewed = () => {
      loadUnreadNotifications();
    };

    window.addEventListener(
      "notificationRead",
      handleNotificationRead
    );

    window.addEventListener(
      "notificationViewed",
      handleNotificationViewed
    );

    const interval = setInterval(
      loadUnreadNotifications,
      3000
    );

    return () => {
      clearInterval(interval);

      window.removeEventListener(
        "notificationRead",
        handleNotificationRead
      );

      window.removeEventListener(
        "notificationViewed",
        handleNotificationViewed
      );
    };
  }, []);

  return (
    <header
  className={`admin-header ${
    location.pathname === "/profile"
      ? "profile-admin-header"
      : ""
  }`}
>

      <div className="admin-header-brand">
  <div className="admin-header-logo">
    <img
      src={require("../assets/logo.jpg")}
      alt="CivicCare Logo"
    />
  </div>

  <h2>CivicCare</h2>
</div>

      <nav className="admin-header-nav">

        <Link to="/admin">
          <FaHome />
          <span>Dashboard</span>
        </Link>

        <Link to="/complaints">
          <FaClipboardList />
          <span>Complaints</span>
        </Link>

        <Link to="/users">
          <FaUsers />
          <span>Users</span>
        </Link>

        <Link
  to="/admin/notifications"
  className="header-notification-link"
>
          <FaBell />
          <span>Notifications</span>

          {hasUnread && (
            <span className="header-notification-dot"></span>
          )}
        </Link>

        <Link to="/analytics">
          <FaChartBar />
          <span>Analytics</span>
        </Link>

        <Link to="/profile">
          <FaUserCircle />
          <span>Profile</span>
        </Link>

        

      </nav>

    </header>
  );
}

export default AdminHeader;