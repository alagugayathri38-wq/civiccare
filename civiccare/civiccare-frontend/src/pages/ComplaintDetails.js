import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import api from "../services/api";
import "../styles/ComplaintDetails.css";

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  

  const [complaint, setComplaint] = useState(null);
  const [rating, setRating] = useState("");
  const [feedback, setFeedback] = useState("");

  const role = localStorage.getItem("role");

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const response = await api.get(`/complaints/${id}`);

        const complaintData = response.data;

        setComplaint(complaintData);

        console.log("Logged-in role:", role);
        console.log("Complaint:", complaintData);

        if (role === "ADMIN") {
          try {
            const takeOverResponse = await api.put(
              `/complaints/${id}/take-over`
            );

            console.log(
              "Admin viewed complaint successfully:",
              takeOverResponse.data
            );
          } catch (error) {
            console.error(
              "Take-over Error:",
              error.response?.data || error.message
            );
          }
        }
      } catch (error) {
        console.error(
          "Error Loading Complaint:",
          error.response?.data || error.message
        );
      }
    };

    fetchComplaint();
  }, [id, role]);

  const refreshComplaint = async () => {
    try {
      const response = await api.get(`/complaints/${id}`);

      setComplaint(response.data);
    } catch (error) {
      console.error(
        "Refresh Complaint Error:",
        error.response?.data || error.message
      );
    }
  };

  const submitRating = async () => {
    if (rating === "") {
      alert("Please select a rating.");
      return;
    }

    try {
      await api.put(
        `/complaints/${id}/rating?rating=${rating}`
      );

      alert("Rating Submitted Successfully");

      setRating("");

      await refreshComplaint();
    } catch (error) {
      console.error(
        "Rating Error:",
        error.response?.data || error.message
      );

      alert("Failed to submit rating.");
    }
  };

  const submitFeedback = async () => {
    if (feedback.trim() === "") {
      alert("Please enter feedback.");
      return;
    }

    try {
      await api.put(
        `/complaints/${id}/feedback?feedback=${encodeURIComponent(
          feedback
        )}`
      );

      alert("Feedback Submitted Successfully");

      setFeedback("");

      await refreshComplaint();
    } catch (error) {
      console.error(
        "Feedback Error:",
        error.response?.data || error.message
      );

      alert("Failed to submit feedback.");
    }
  };

  if (!complaint) {
    return (
      <div className="complaint-details-loading">
        Loading complaint details...
      </div>
    );
  }

  const isResolved =
    complaint.status?.toUpperCase() === "RESOLVED";

  const isCitizen =
    role === "CITIZEN";

  const hasCoordinates =
    complaint.latitude !== null &&
    complaint.latitude !== undefined &&
    complaint.longitude !== null &&
    complaint.longitude !== undefined;

  const statusClass =
    complaint.status
      ?.toLowerCase()
      .replace("_", "-") || "";

  const priorityClass =
    complaint.priority
      ?.toLowerCase() || "";

  return (
    <div className="complaint-details-page">
      <button
  className="back-mycomplaints-btn"
  onClick={() => {
    if (location.state?.fromNotifications) {
      navigate("/citizen/notifications");
    } else {
      navigate("/myComplaints");
    }
  }}
>
  {location.state?.fromNotifications
    ? "← Back to Notifications"
    : "← Back to My Complaints"}
</button>

      <div className="complaint-page-heading">
        <span>CIVICCARE COMPLAINT PORTAL</span>

        <h1>Complaint Details</h1>

        <p>
          View the complete information and current status
          of your complaint.
        </p>
      </div>

      <div className="complaint-details-container">

        <div className="complaint-hero-card">

          {complaint.imageUrl ? (
            <img
              className="complaint-image"
              src={complaint.imageUrl}
              alt="Complaint"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <div className="complaint-no-image">
              <span>🏙️</span>
              <p>No complaint image available</p>
            </div>
          )}

          <div className="complaint-hero-overlay">

            <div className="complaint-hero-content">

              

              <h2>{complaint.title}</h2>

              <p>
                {complaint.location || "Location not available"}
              </p>

              <strong>
                Tracking Number:{" "}
                {complaint.trackingNumber ||
                  "Not Available"}
              </strong>

            </div>

            <div className="complaint-badges">

              <span
                className={`status-badge ${statusClass}`}
              >
                {complaint.status
                  ?.replace("_", " ") ||
                  "UNKNOWN"}
              </span>

              <span
                className={`priority-badge ${priorityClass}`}
              >
                {complaint.priority ||
                  "NOT AVAILABLE"}
              </span>

            </div>

          </div>
        </div>

        <div className="complaint-summary">

          <div>
            <span>Complaint ID</span>
            <strong>#{complaint.id}</strong>
          </div>

          <div>
            <span>Category</span>
            <strong>
              {complaint.category || "Not Available"}
            </strong>
          </div>

          <div>
            <span>Department</span>
            <strong>
              {complaint.assignedDepartment ||
                "Not Assigned"}
            </strong>
          </div>

          <div>
            <span>Support</span>
            <strong>
              {complaint.supportCount || 0}
            </strong>
          </div>

        </div>

        <section className="details-section">

          <div className="details-section-header">
            <span>
              <span className="section-icon">
                📝
              </span>
              Complaint Information
            </span>
          </div>

          <div className="details-section-content">

            <div className="information-grid">

              <div className="information-item">
                <span>Complaint ID</span>
                <strong>
                  #{complaint.id}
                </strong>
              </div>

              <div className="information-item">
                <span>Tracking Number</span>
                <strong>
                  {complaint.trackingNumber ||
                    "Not Available"}
                </strong>
              </div>

              <div className="information-item">
                <span>Category</span>
                <strong>
                  {complaint.category ||
                    "Not Available"}
                </strong>
              </div>

              <div className="information-item">
                <span>Location</span>
                <strong>
                  {complaint.location ||
                    "Not Available"}
                </strong>
              </div>

              <div className="information-item full">
                <span>Description</span>
                <p>
                  {complaint.description ||
                    "No description available."}
                </p>
              </div>

              <div className="information-item">
                <span>Assigned Department</span>
                <strong>
                  {complaint.assignedDepartment ||
                    "Not Assigned"}
                </strong>
              </div>

              <div className="information-item">
                <span>Support Count</span>
                <strong>
                  {complaint.supportCount || 0}
                </strong>
              </div>

              <div className="information-item full">
                <span>Administrator Remarks</span>
                <p>
                  {complaint.adminRemarks ||
                    "No remarks yet."}
                </p>
              </div>

            </div>

          </div>

        </section>

        <section className="details-section">

          <div className="details-section-header">
            <span>
              <span className="section-icon">
                📍
              </span>
              Complaint Location
            </span>
          </div>

          <div className="details-section-content">

            {hasCoordinates ? (
              <>
                <div className="coordinate-box">

                  <div>
                    <span>Latitude</span>
                    <strong>
                      {complaint.latitude}
                    </strong>
                  </div>

                  <div>
                    <span>Longitude</span>
                    <strong>
                      {complaint.longitude}
                    </strong>
                  </div>

                </div>

                <iframe
                  title="Complaint Location Map"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                    Number(complaint.longitude) - 0.01
                  }%2C${
                    Number(complaint.latitude) - 0.01
                  }%2C${
                    Number(complaint.longitude) + 0.01
                  }%2C${
                    Number(complaint.latitude) + 0.01
                  }&layer=mapnik&marker=${
                    complaint.latitude
                  }%2C${
                    complaint.longitude
                  }`}
                />

                <p className="map-description">
                  Complaint location marked on the map.
                </p>
              </>
            ) : (
              <p className="info-message">
                Location coordinates are not available
                for this complaint.
              </p>
            )}

          </div>

        </section>

        <section className="details-section">

          <div className="details-section-header">
            <span>
              <span className="section-icon">
                ⭐
              </span>
              Rating & Feedback
            </span>
          </div>

          <div className="details-section-content">

            <div className="current-rating">
              <span>Current Rating</span>

              <strong>
                {complaint.rating
                  ? `${complaint.rating} Star(s)`
                  : "Not Rated Yet"}
              </strong>
            </div>

            <div className="current-feedback">
              <span>Current Feedback</span>

              <p>
                {complaint.feedback ||
                  "No Feedback Yet"}
              </p>
            </div>

            {isCitizen && isResolved && (
              <div className="interaction-area">

                <label>
                  Submit Rating
                </label>

                <div className="interaction-row">

                  <select
                    value={rating}
                    onChange={(e) =>
                      setRating(e.target.value)
                    }
                  >
                    <option value="">
                      Select Rating
                    </option>

                    <option value="1">
                      1 Star
                    </option>

                    <option value="2">
                      2 Stars
                    </option>

                    <option value="3">
                      3 Stars
                    </option>

                    <option value="4">
                      4 Stars
                    </option>

                    <option value="5">
                      5 Stars
                    </option>
                  </select>

                  <button
                    onClick={submitRating}
                  >
                    Submit Rating
                  </button>

                </div>

              </div>
            )}

            {isCitizen && isResolved && (
              <div className="interaction-area">

                <label>
                  Submit Feedback
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your feedback..."
                  value={feedback}
                  onChange={(e) =>
                    setFeedback(e.target.value)
                  }
                />

                <button
                  onClick={submitFeedback}
                >
                  Submit Feedback
                </button>

              </div>
            )}

          </div>

        </section>

      </div>

    </div>
  );
}

export default ComplaintDetails;