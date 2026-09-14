import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/MyComplaints.css";
import { Link } from "react-router-dom";

import {
  FaClipboardList,
  FaArrowLeft,
  FaArrowRight,
  FaMapMarkerAlt,
  FaHashtag,
  FaSyncAlt,
} from "react-icons/fa";

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    try {
      const response = await api.get("/complaints");
      setComplaints(response.data);
    } catch (error) {
      console.log("Error Loading Complaints:", error);
    }
  };

  return (
    <div className="mycomplaints-container">

      {/* BACK TO DASHBOARD */}

      <Link to="/citizen" className="back-dashboard">
        <FaArrowLeft />
        <span>Back to Dashboard</span>
      </Link>

      {/* PAGE HEADER */}

      <div className="mycomplaints-header">
        <div className="mycomplaints-title">

          <div className="title-icon">
            <FaClipboardList />
          </div>

          <div>
            <span className="page-label">
              CIVICCARE CITIZEN PORTAL
            </span>

            <h1>My Complaints</h1>

            <p>
              View and track all the public issues you have reported.
            </p>
          </div>

        </div>

        {/* REFRESH */}

        <button
          className="refresh-btn"
          onClick={loadComplaints}
        >
          <FaSyncAlt />
          <span>Refresh</span>
        </button>
      </div>

      {/* COMPLAINT COUNT */}

      <div className="complaints-summary">
        <span>
          {complaints.length}{" "}
          {complaints.length === 1
            ? "Complaint"
            : "Complaints"}{" "}
          Registered
        </span>
      </div>

      {/* COMPLAINT CARDS */}

      {complaints.length > 0 ? (

        <div className="complaints-grid">

          {complaints.map((complaint) => (

            <div
              className="complaint-card"
              key={complaint.id}
            >

              {/* IMAGE AREA */}

              <div className="complaint-image">

                {complaint.imageUrl && (
                  <img
                    src={complaint.imageUrl}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}

                <div className="complaint-id">
                  <FaHashtag />
                  {complaint.id}
                </div>

              </div>

              {/* CARD CONTENT */}

              <div className="complaint-card-content">

                {/* CATEGORY + PRIORITY */}

                <div className="complaint-top-row">

                  <span className="complaint-category">
                    {complaint.category || "GENERAL"}
                  </span>

                  <span
                    className={`priority ${(
                      complaint.priority || "low"
                    ).toLowerCase()}`}
                  >
                    {complaint.priority || "LOW"}
                  </span>

                </div>

                {/* TITLE */}

                <h2>
                  {complaint.title}
                </h2>

                {/* DETAILS */}

                <div className="complaint-details">

                  {/* STATUS */}

                  <div className="detail-item">

                    <span>STATUS</span>

                    <strong>
                      <span
                        className={`status ${(
                          complaint.status || "pending"
                        )
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {complaint.status || "PENDING"}
                      </span>
                    </strong>

                  </div>

                  {/* TRACKING NUMBER */}

                  <div className="detail-item">

                    <span>
                      TRACKING NUMBER
                    </span>

                    <strong className="tracking-number">
                      {complaint.trackingNumber ||
                        "Not Available"}
                    </strong>

                  </div>

                  {/* LOCATION */}

                  {complaint.location && (
                    <div className="detail-location">

                      <FaMapMarkerAlt />

                      <span>
                        {complaint.location}
                      </span>

                    </div>
                  )}

                </div>

                {/* VIEW COMPLAINT */}

                <Link
                  to={`/complaint/${complaint.id}`}
                  className="view-btn"
                >
                  <span>
                    View Complaint
                  </span>

                  <FaArrowRight />
                </Link>

              </div>

            </div>

          ))}

        </div>

      ) : (

        /* NO COMPLAINTS */

        <div className="no-complaints">

          <div className="no-complaints-icon">
            <FaClipboardList />
          </div>

          <h2>
            No Complaints Found
          </h2>

          <p>
            You have not registered any complaints yet.
          </p>

          <Link
            to="/registerComplaint"
            className="register-now-btn"
          >
            <span>
              Register a Complaint
            </span>

            <FaArrowRight />
          </Link>

        </div>

      )}

    </div>
  );
}

export default MyComplaints;