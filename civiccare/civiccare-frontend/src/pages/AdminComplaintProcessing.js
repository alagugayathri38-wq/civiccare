import { useCallback, useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import api from "../services/api";
import "../styles/AdminComplaintProcessing.css";
import defaultComplaintImage from "../assets/civiccare-city.jpg";
import AdminHeader from "../components/AdminHeader";

function AdminComplaintProcessing() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();


  const [complaint, setComplaint] = useState(null);
  const [remarks, setRemarks] = useState("");

  /* LOAD COMPLAINT */

  const loadComplaint = useCallback(async () => {
    try {
      const response = await api.get(`/complaints/${id}`);

      setComplaint(response.data);
      setRemarks(response.data.adminRemarks || "");
    } catch (error) {
      console.log(error);
    }
  }, [id]);

  useEffect(() => {
    loadComplaint();
  }, [loadComplaint]);

  /* ASSIGN DEPARTMENT */

  const assignDepartment = async (department) => {
    try {
      await api.put(
        `/complaints/${id}/assign?department=${department}`
      );

      loadComplaint();
    } catch (error) {
      console.log(error);
    }
  };

  /* START WORK */

  const startWork = async () => {
    try {
      await api.put(`/complaints/${id}/start`);

      loadComplaint();
    } catch (error) {
      console.log(error);
    }
  };

  /* RESOLVE */

  const resolveComplaint = async () => {
    try {
      await api.put(
        `/complaints/${id}/status?status=RESOLVED&role=ADMIN`
      );

      loadComplaint();
    } catch (error) {
      console.log(error);
    }
  };

  /* ESCALATE */

  const escalateComplaint = async () => {
    try {
      await api.put(`/complaints/${id}/escalate`);

      loadComplaint();
    } catch (error) {
      console.log(error);
    }
  };

  /* REOPEN */

  const reopenComplaint = async () => {
    try {
      await api.put(`/complaints/${id}/reopen`);

      loadComplaint();
    } catch (error) {
      console.log(error);
    }
  };

  /* SAVE REMARK */

  const saveRemark = async () => {
    try {
      await api.put(
        `/complaints/${id}/remarks?remark=${encodeURIComponent(
          remarks
        )}`
      );

      alert("Remark Saved Successfully");

      loadComplaint();
    } catch (error) {
      console.log(error);

      alert("Failed to Save Remark");
    }
  };

  /* IMAGE */

  const getImage = () => {
    if (complaint.imageUrl) {
      return complaint.imageUrl;
    }

    return defaultComplaintImage;
  };

  /* STATUS CLASS */

  const getStatusClass = () => {
    return (complaint.status || "PENDING").toLowerCase();
  };

  /* LOADING */

  if (!complaint) {
    return (
      <>
        <AdminHeader />

        <div className="processing-loading">
          <div className="loading-spinner"></div>
          Loading complaint...
        </div>
      </>
    );
  }

  return (
    <>
      {/* FIXED ADMIN HEADER */}

      <AdminHeader />

      <div className="processing-container">

        {/* PAGE HEADER */}

        <div className="processing-header">

          <div>

            <span className="processing-label">
              ADMIN COMPLAINT WORKBENCH
            </span>

            <h1>Process Complaint</h1>

            {/* BACK TO COMPLAINTS */}

            <button
  type="button"
  className="back-complaints-btn"
  onClick={() => {
    if (location.state?.fromNotifications) {
      navigate("/admin/notifications");
    } else {
      navigate("/complaints");
    }
  }}
>
  {location.state?.fromNotifications
    ? "← Back to Notifications"
    : "← Back to Complaints"}
</button>

          </div>

          {/* CASE REFERENCE */}

          <div className="case-reference">

            <span>CASE REFERENCE</span>

            <strong>
              CVC-{String(complaint.id).padStart(4, "0")}
            </strong>

            <small>
              {complaint.trackingNumber ||
                `CC2026${String(complaint.id).padStart(4, "0")}`}
            </small>

          </div>

        </div>

        {/* MAIN COMPLAINT OVERVIEW */}

        <div className="complaint-overview">

          <div
            className="overview-image"
            style={{
              backgroundImage: `url("${getImage()}")`,
            }}
          >

            <div className="overview-image-overlay"></div>

            <div className="image-caption">

              <strong>
                {complaint.category || "GENERAL"}
              </strong>

            </div>

          </div>

          <div className="overview-details">

            <div className="title-row">

              <div>

                <span className="field-label">
                  COMPLAINT TITLE
                </span>

                <h2>{complaint.title}</h2>

              </div>

              <div
                className={`status-badge ${getStatusClass()}`}
              >

                <span></span>

                {(complaint.status || "PENDING").replace(
                  "_",
                  " "
                )}

              </div>

            </div>

            <div className="overview-grid">

              {/* PRIORITY */}

              <div className="overview-item">

                <span>Priority</span>

                <strong
                  className={`priority-value ${
                    (complaint.priority || "LOW").toLowerCase()
                  }`}
                >
                  {complaint.priority || "LOW"}
                </strong>

              </div>

              {/* CATEGORY */}

              <div className="overview-item">

                <span>Category</span>

                <strong>
                  {complaint.category || "GENERAL"}
                </strong>

              </div>

              {/* LOCATION */}

              <div className="overview-item">

                <span>Location</span>

                <strong>
                  {complaint.location || "Not provided"}
                </strong>

              </div>

              {/* SUPPORT COUNT */}

              <div className="overview-item">

                <span>Support Count</span>

                <strong>
                  {complaint.supportCount || 0}
                </strong>

              </div>

              {/* ASSIGNED DEPARTMENT */}

              <div className="overview-item">

                <span>Assigned Department</span>

                <strong>
                  {complaint.assignedDepartment ||
                    "Not Assigned"}
                </strong>

              </div>

              {/* COMPLAINT ID */}

              <div className="overview-item">

                <span>Complaint ID</span>

                <strong>
                  #{complaint.id}
                </strong>

              </div>

            </div>

          </div>

        </div>

        {/* DESCRIPTION */}

        <div className="processing-section">

          <div className="section-heading">

            <div className="section-icon">
              ≡
            </div>

            <div>
              <h2>Complaint Description</h2>
            </div>

          </div>

          <div className="description-box">

            {complaint.description ||
              "No description provided."}

          </div>

        </div>

        {/* STATUS WORKFLOW */}

        <div className="processing-section">

          <div className="section-heading">

            <div className="section-icon">
              ↗
            </div>

            <div>
              <h2>Complaint Status</h2>
            </div>

          </div>

          <div className="status-workflow">

            {/* PENDING */}

            <div
              className={`workflow-step ${
                complaint.status === "PENDING"
                  ? "active"
                  : ""
              }`}
            >

              <div className="workflow-circle">
                1
              </div>

              <span>Pending</span>

            </div>

            <div className="workflow-line"></div>

            {/* IN PROGRESS */}

            <div
              className={`workflow-step ${
                complaint.status === "IN_PROGRESS"
                  ? "active"
                  : ""
              }`}
            >

              <div className="workflow-circle">
                2
              </div>

              <span>In Progress</span>

            </div>

            <div className="workflow-line"></div>

            {/* ESCALATED */}

            <div
              className={`workflow-step ${
                complaint.status === "ESCALATED"
                  ? "active"
                  : ""
              }`}
            >

              <div className="workflow-circle">
                3
              </div>

              <span>Escalated</span>

            </div>

            <div className="workflow-line"></div>

            {/* RESOLVED */}

            <div
              className={`workflow-step ${
                complaint.status === "RESOLVED"
                  ? "active"
                  : ""
              }`}
            >

              <div className="workflow-circle">
                4
              </div>

              <span>Resolved</span>

            </div>

            <div className="workflow-line"></div>

            {/* REOPENED */}

            <div
              className={`workflow-step ${
                complaint.status === "REOPENED"
                  ? "active"
                  : ""
              }`}
            >

              <div className="workflow-circle">
                5
              </div>

              <span>Reopened</span>

            </div>

          </div>

        </div>

        {/* ADMINISTRATION */}

        <div className="admin-grid">

          {/* DEPARTMENT */}

          <div className="processing-section admin-panel">

            <div className="section-heading">

              <div className="section-icon">
                ⌖
              </div>

              <div>
                <h2>Department Assignment</h2>
              </div>

            </div>

            <label>
              Assigned Department
            </label>

            <select
              value={complaint.assignedDepartment || ""}
              onChange={(e) =>
                assignDepartment(e.target.value)
              }
            >

              <option value="">
                Select Department
              </option>

              <option value="Water Department">
                Water Department
              </option>

              <option value="Road Department">
                Road Department
              </option>

              <option value="Electricity Department">
                Electricity Department
              </option>

              <option value="Sanitation Department">
                Sanitation Department
              </option>

            </select>

          </div>

          {/* REMARKS */}

          <div className="processing-section admin-panel">

            <div className="section-heading">

              <div className="section-icon">
                ✎
              </div>

              <div>
                <h2>Admin Remarks</h2>
              </div>

            </div>

            <textarea
              value={remarks}
              onChange={(e) =>
                setRemarks(e.target.value)
              }
              placeholder="Enter administrative remarks..."
              rows="5"
            ></textarea>

            <button
              className="save-remark-btn"
              onClick={saveRemark}
            >
              Save Remark
            </button>

          </div>

        </div>

        {/* ACTIONS */}

        <div className="processing-section action-section">

          <div className="section-heading">

            <div className="section-icon">
              ⚙
            </div>

            <div>
              <h2>Complaint Action</h2>
            </div>

          </div>

          <div className="action-buttons">

            {/* PENDING */}

            {complaint.status === "PENDING" && (

              <button
                className="action-btn start-btn"
                disabled={!complaint.assignedDepartment}
                onClick={startWork}
              >
                Start Work
              </button>

            )}

            {/* IN PROGRESS */}

            {complaint.status === "IN_PROGRESS" && (
              <>
                <button
                  className="action-btn resolve-btn"
                  onClick={resolveComplaint}
                >
                  Resolve Complaint
                </button>

                <button
                  className="action-btn escalate-btn"
                  onClick={escalateComplaint}
                >
                  Escalate Complaint
                </button>
              </>
            )}

            {/* ESCALATED */}

            {complaint.status === "ESCALATED" && (

              <button
                className="action-btn resolve-btn"
                onClick={resolveComplaint}
              >
                Resolve Complaint
              </button>

            )}

            {/* RESOLVED */}

            {complaint.status === "RESOLVED" && (

              <button
                className="action-btn reopen-btn"
                onClick={reopenComplaint}
              >
                Reopen Complaint
              </button>

            )}

            {/* REOPENED */}

            {complaint.status === "REOPENED" && (
              <>
                <button
                  className="action-btn start-btn"
                  onClick={startWork}
                >
                  Resume Work
                </button>

                <button
                  className="action-btn escalate-btn"
                  onClick={escalateComplaint}
                >
                  Escalate Complaint
                </button>

                <button
  className="action-btn timeline-btn"
  onClick={() =>
    navigate(
      `/admin/complaint/${complaint.id}/timeline`
    )
  }
>
  View Timeline
</button>
              </>
            )}

          </div>

        </div>

        {/* CITIZEN RESPONSE */}

        <div className="citizen-response">

          <div>

            <span>Current Rating</span>

            <strong>
              {complaint.rating
                ? `${complaint.rating} / 5`
                : "Not Rated Yet"}
            </strong>

          </div>

          <div>

            <span>Citizen Feedback</span>

            <strong>
              {complaint.feedback ||
                "No Feedback Yet"}
            </strong>

          </div>

        </div>

      </div>
    </>
  );
}

export default AdminComplaintProcessing;