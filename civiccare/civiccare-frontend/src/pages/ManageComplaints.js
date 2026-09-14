import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/ManageComplaints.css";
import AdminHeader from "../components/AdminHeader";

function ManageComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    try {
      const response = await api.get("/complaints");
      setComplaints(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const searchComplaint = async () => {
    try {
      if (search === "") {
        loadComplaints();
        return;
      }

      const response = await api.get(
        `/complaints/search?title=${search}`
      );

      setComplaints(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filterByStatus = async (value) => {
    setStatus(value);

    if (value === "ALL") {
      loadComplaints();
      return;
    }

    try {
      const response = await api.get(
        `/complaints/status/${value}`
      );

      setComplaints(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getCategoryIcon = (category) => {
    const value = (category || "").toUpperCase();

    if (value.includes("ELECTRIC")) return "⚡";
    if (value.includes("WATER")) return "💧";
    if (value.includes("ROAD")) return "▣";
    if (value.includes("SANIT")) return "♻";

    return "📋";
  };

  const getImage = (complaint) => {
    if (complaint.imageUrl) {
      return complaint.imageUrl;
    }

    return "/assets/civiccare-city.jpg";
  };

  const processComplaint = (id) => {
    window.location.href = `/admin/complaint/${id}`;
  };

  return (
    <>
    <AdminHeader />
    <div className="manage-container">

      {/* HEADER */}
      <div className="manage-header">
        <div>
          <h1>Manage Complaints</h1>
        </div>

        <div className="complaint-count">
          <div className="count-icon">▣</div>

          <div>
            <span>Total Complaints</span>
            <strong>{complaints.length}</strong>
          </div>
        </div>
      </div>

      {/* SEARCH AND FILTER */}
      <div className="search-box">

        <div className="search-input-wrapper">
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search Complaint..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button onClick={searchComplaint}>
          Search
        </button>

        <select
          value={status}
          onChange={(e) => filterByStatus(e.target.value)}
        >
          <option value="ALL">All Complaints</option>
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="RESOLVED">Resolved</option>
          <option value="ESCALATED">Escalated</option>
          <option value="REOPENED">Reopened</option>
        </select>

      </div>

      {/* COMPLAINT CARDS */}
      <div className="complaints-grid">

        {complaints.map((complaint) => (

          <div
            className="complaint-card"
            key={complaint.id}
          >

            {/* IMAGE */}
            <div
              className="complaint-image"
              style={{
                backgroundImage: `url("${getImage(complaint)}")`,
              }}
            >

              <div className="image-overlay"></div>

              <div className="category-badge">
                <span>
                  {getCategoryIcon(complaint.category)}
                </span>

                {complaint.category || "GENERAL"}
              </div>

              <div
                className={`image-priority ${
                  (complaint.priority || "LOW").toLowerCase()
                }`}
              >
                {complaint.priority || "LOW"}
              </div>

            </div>

            {/* CARD CONTENT */}
            <div className="complaint-content">

              <h2>{complaint.title}</h2>

              <div className="complaint-id">
                #{`CVC-${String(complaint.id).padStart(4, "0")}`}
              </div>

              <div className="complaint-info">

                {/* CATEGORY */}
                <div className="info-item">

                  <div className="info-icon category-icon">
                    {getCategoryIcon(complaint.category)}
                  </div>

                  <div>
                    <span>Category</span>

                    <strong>
                      {complaint.category || "General"}
                    </strong>
                  </div>

                </div>

                {/* PRIORITY */}
                <div className="info-item">

                  <div className="info-icon priority-icon">
                    ◆
                  </div>

                  <div>
                    <span>Priority</span>

                    <strong
                      className={`priority-text ${
                        (complaint.priority || "LOW").toLowerCase()
                      }`}
                    >
                      {complaint.priority || "LOW"}
                    </strong>
                  </div>

                </div>

                {/* STATUS */}
                <div className="info-item">

                  <div className="info-icon status-icon">
                    ✓
                  </div>

                  <div>
                    <span>Status</span>

                    <strong
                      className={`status-text ${
                        (complaint.status || "PENDING").toLowerCase()
                      }`}
                    >
                      {(complaint.status || "PENDING").replace(
                        "_",
                        " "
                      )}
                    </strong>
                  </div>

                </div>

              </div>

              {/* LOCATION + PROCESS */}
              <div className="complaint-footer">

                <div className="location">

                  <span className="location-icon">
                    ⌖
                  </span>

                  <div>
                    <span>Location</span>

                    <strong>
                      {complaint.location ||
                        "Location not provided"}
                    </strong>
                  </div>

                </div>

                <button
                  type="button"
                  className="process-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    processComplaint(complaint.id);
                  }}
                >
                  Process Complaint
                  <span>→</span>
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* NO COMPLAINTS */}
      {complaints.length === 0 && (
        <div className="no-complaints">
          No complaints found.
        </div>
      )}

    </div>
    </>
  );
}

export default ManageComplaints;