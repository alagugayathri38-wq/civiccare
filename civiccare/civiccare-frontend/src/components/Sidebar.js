import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  FaHome,
  FaClipboardList,
  FaUsers,
  FaBell,
  FaSignOutAlt,
  FaChartBar,
  FaUserCircle,
} from "react-icons/fa";

import api from "../services/api";
import "../styles/Sidebar.css";

function Sidebar() {

  const [hasUnread, setHasUnread] = useState(false);

  // ==========================================
  // CHECK UNREAD NOTIFICATIONS
  // ==========================================

  const loadUnreadNotifications = async () => {

    try {

      const role =
        localStorage.getItem("role");

      const userId =
        localStorage.getItem("userId");

      // ==========================================
      // ADMIN
      // ==========================================

      if (role === "ADMIN") {

        const response = await api.get(
          "/notifications/admin/unread"
        );

        console.log(
          "Admin unread:",
          response.data
        );

        setHasUnread(
          Boolean(response.data)
        );

        return;
      }

      // ==========================================
      // CITIZEN
      // ==========================================

      if (role === "CITIZEN") {

        if (!userId) {

          console.log(
            "Citizen userId not found"
          );

          setHasUnread(false);

          return;
        }

        const response = await api.get(
          `/notifications/user/${userId}/unread`
        );

        console.log(
          "Citizen unread:",
          response.data
        );

        setHasUnread(
          Boolean(response.data)
        );

        return;
      }
      
      // ==========================================
      // UNKNOWN ROLE
      // ==========================================

      setHasUnread(false);

    } catch (error) {

      console.error(
        "Sidebar Notification Error:",
        error.response?.data ||
        error.message
      );

      setHasUnread(false);
    }
  };

  // ==========================================
  // LOAD + LISTEN FOR CHANGES
  // ==========================================

  useEffect(() => {

    loadUnreadNotifications();

    // When notification is read
    const handleNotificationRead = () => {

      loadUnreadNotifications();

    };

    // When notification page is viewed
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

    // Check every 3 seconds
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

  // ==========================================
  // SIDEBAR
  // ==========================================

  return (

    <div className="sidebar">

      <h2>
        CivicCare
      </h2>

      {/* Dashboard */}

      <Link to="/admin">

        <FaHome />

        <span>
          Dashboard
        </span>

      </Link>

      {/* Complaints */}

      <Link to="/complaints">

        <FaClipboardList />

        <span>
          Complaints
        </span>

      </Link>

      {/* Users */}

      <Link to="/users">

        <FaUsers />

        <span>
          Users
        </span>

      </Link>

      {/* Notifications */}

      <Link
        to="/notifications"
        className="notification-link"
      >

        <FaBell />

        <span>
          Notifications
        </span>

        {hasUnread && (
          <span className="notification-dot"></span>
        )}

      </Link>

      {/* Analytics */}

      <Link to="/analytics">

        <FaChartBar />

        <span>
          Analytics
        </span>

      </Link>

      <Link to="/profile">

  <FaUserCircle />

  <span>
    Profile
  </span>

</Link>

      {/* Logout */}

      <Link to="/">

        <FaSignOutAlt />

        <span>
          Logout
        </span>

      </Link>

    </div>
  );
}

export default Sidebar;