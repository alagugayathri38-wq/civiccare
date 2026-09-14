import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaArrowLeft,
  FaClipboardCheck,
  FaMapMarkerAlt,
  FaBuilding,
  FaHashtag,
  FaUsers,
  FaExclamationCircle
} from "react-icons/fa";
import api from "../services/api";
import "../styles/TrackComplaint.css";

function TrackComplaint() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [complaint, setComplaint] = useState(null);

  const trackComplaint = async () => {
    if (trackingNumber.trim() === "") {
      alert("Enter Tracking Number");
      return;
    }

    try {
      const response = await api.get(
        `/complaints/track/${trackingNumber}`
      );

      setComplaint(response.data);
    } catch (error) {
      alert("Complaint Not Found");
      setComplaint(null);
    }
  };

  return (
    <div className="track-container">

      <Link to="/citizen" className="track-back">
        <FaArrowLeft />
        Back to Dashboard
      </Link>

      <section className="track-header">
        <div className="track-title-icon">
          <FaClipboardCheck />
        </div>

        <span className="track-label">CIVICCARE CITIZEN PORTAL</span>

        <h1>Track Complaint</h1>

        <p>
          Enter your complaint tracking number to check the latest status
          and details of your complaint.
        </p>
      </section>

      <section className="track-search-card">
        <div className="track-search-heading">
          <FaSearch />
          <div>
            <h2>Find Your Complaint</h2>
            
              </div>
        </div>

        <div className="track-search-box">
          <input
            type="text"
            placeholder="Enter Tracking Number"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                trackComplaint();
              }
            }}
          />

          <button onClick={trackComplaint}>
            <FaSearch />
            Track Complaint
          </button>
        </div>
      </section>

      {complaint && (
        <section className="track-result-card">

          <div className="track-result-header">
            <div>
              <span className="result-label">COMPLAINT DETAILS</span>
              <h2>{complaint.title}</h2>
            </div>

            <span
              className={`track-status ${String(
                complaint.status || ""
              ).toLowerCase().replace(" ", "-")}`}
            >
              {complaint.status}
            </span>
          </div>

          <div className="track-details-grid">

            <div className="track-detail">
              <div className="track-detail-icon">
                <FaHashtag />
              </div>
              <div>
                <span>TRACKING NUMBER</span>
                <strong>{complaint.trackingNumber}</strong>
              </div>
            </div>

            <div className="track-detail">
              <div className="track-detail-icon">
                <FaClipboardCheck />
              </div>
              <div>
                <span>CATEGORY</span>
                <strong>{complaint.category}</strong>
              </div>
            </div>

            <div className="track-detail">
              <div className="track-detail-icon">
                <FaExclamationCircle />
              </div>
              <div>
                <span>PRIORITY</span>
                <strong>{complaint.priority}</strong>
              </div>
            </div>

            <div className="track-detail">
              <div className="track-detail-icon">
                <FaMapMarkerAlt />
              </div>
              <div>
                <span>LOCATION</span>
                <strong>{complaint.location}</strong>
              </div>
            </div>

            <div className="track-detail">
              <div className="track-detail-icon">
                <FaBuilding />
              </div>
              <div>
                <span>DEPARTMENT</span>
                <strong>
                  {complaint.assignedDepartment || "Not Assigned"}
                </strong>
              </div>
            </div>

            <div className="track-detail">
              <div className="track-detail-icon">
                <FaUsers />
              </div>
              <div>
                <span>SUPPORT COUNT</span>
                <strong>{complaint.supportCount}</strong>
              </div>
            </div>

          </div>

        </section>
      )}

    </div>
  );
}

export default TrackComplaint;