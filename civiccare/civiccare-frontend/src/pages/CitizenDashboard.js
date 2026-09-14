
import "../styles/CitizenDashboard.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  FaPlusCircle,
  FaClipboardList,
  FaSearch,
  FaBell,
  FaHistory,
  FaUserCircle,
  FaArrowRight,
  FaCity,
} from "react-icons/fa";

import api from "../services/api";

function CitizenDashboard() {
  const [hasUnread, setHasUnread] = useState(false);

  const loadUnreadNotifications = async () => {
    try {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        setHasUnread(false);
        return;
      }

      const response = await api.get(
        `/notifications/user/${userId}/unread`
      );

      setHasUnread(Boolean(response.data));
    } catch (error) {
      console.error(
        "Citizen notification dot error:",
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
    <div className="citizen-container">
      <section className="citizen-welcome">
        <div className="welcome-content">
          <span className="welcome-label">
            CIVICCARE CITIZEN PORTAL
          </span>

          <h1>Welcome to CivicCare</h1>

          <p>
            Report public issues, track your complaints,
            and stay updated on their resolution.
          </p>
        </div>

        <div className="welcome-icon">
          <FaCity />
        </div>
      </section>

      <div className="citizen-section-heading">
        <div>
          <span>QUICK ACTIONS</span>
          <h2>Manage Your Civic Complaints</h2>
        </div>
      </div>

      <div className="dashboard-cards">
        <Link
          to="/registerComplaint"
          className="dashboard-card register-card"
        >
          <div className="card-icon">
            <FaPlusCircle />
          </div>

          <div className="card-content">
            <h2>Register Complaint</h2>
            <p>
              Report a new public issue and provide
              the necessary details.
            </p>
          </div>

          <FaArrowRight className="card-arrow" />
        </Link>

        <Link
          to="/myComplaints"
          className="dashboard-card"
        >
          <div className="card-icon">
            <FaClipboardList />
          </div>

          <div className="card-content">
            <h2>My Complaints</h2>
            <p>
              View and manage all the complaints
              you have submitted.
            </p>
          </div>

          <FaArrowRight className="card-arrow" />
        </Link>

        <Link
          to="/trackComplaint"
          className="dashboard-card"
        >
          <div className="card-icon">
            <FaSearch />
          </div>

          <div className="card-content">
            <h2>Track Complaint</h2>
            <p>
              Check the current status using your
              complaint tracking number.
            </p>
          </div>

          <FaArrowRight className="card-arrow" />
        </Link>

        <Link
  to="/citizen/notifications"
  className="dashboard-card notification-card"
>
          <div className="card-icon notification-icon">
            <FaBell />

            {hasUnread && (
              <span className="citizen-notification-dot"></span>
            )}
          </div>

          <div className="card-content">
            <h2>Notifications</h2>
            <p>
              View the latest updates and
              notifications about your complaints.
            </p>
          </div>

          <FaArrowRight className="card-arrow" />
        </Link>

        <Link
          to="/citizen/history"
          className="dashboard-card"
        >
          <div className="card-icon">
            <FaHistory />
          </div>

          <div className="card-content">
            <h2>Complaint History</h2>
            <p>
              View your previous complaints and
              their resolution history.
            </p>
          </div>

          <FaArrowRight className="card-arrow" />
        </Link>

        <Link
          to="/profile"
          className="dashboard-card"
        >
          <div className="card-icon">
            <FaUserCircle />
          </div>

          <div className="card-content">
            <h2>My Profile</h2>
            <p>
              View and update your personal account
              information.
            </p>
          </div>

          <FaArrowRight className="card-arrow" />
        </Link>
      </div>
    </div>
  );
}

export default CitizenDashboard;
