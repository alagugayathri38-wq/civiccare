import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/CitizenComplaintHistory.css";

function CitizenComplaintHistory() {
    const [complaints, setComplaints] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        loadComplaints();
    }, []);

    const loadComplaints = async () => {
        try {
            const response = await api.get("/complaints/my");
            setComplaints(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="history-container">
            <button
                className="back-dashboard-btn"
                onClick={() => navigate("/citizen")}
            >
                ← Back to Dashboard
            </button>

            <div className="history-header">
                <span className="history-label">
                    CIVICCARE CITIZEN PORTAL
                </span>

                <h1>My Complaint History</h1>

                <p>
                    View the complete history and timeline of complaints you
                    have submitted.
                </p>
            </div>

            <div className="history-summary">
                <span>
                    {complaints.length}{" "}
                    {complaints.length === 1
                        ? "Complaint"
                        : "Complaints"}{" "}
                    Registered
                </span>
            </div>

            {complaints.length === 0 ? (
                <div className="history-empty">
                    <h3>No Complaints Found</h3>
                    <p>
                        You have not registered any complaints yet.
                    </p>
                </div>
            ) : (
                <div className="complaints-history-grid">
                    {complaints.map((complaint) => (
                        <div
                            className="history-complaint-card"
                            key={complaint.id}
                        >
                            <div className="history-card-top">
                                <span className="history-category">
                                    {complaint.category || "GENERAL"}
                                </span>

                                <span
                                    className={`history-status ${
                                        (complaint.status || "pending")
                                            .toLowerCase()
                                            .replace(" ", "-")
                                    }`}
                                >
                                    {complaint.status || "PENDING"}
                                </span>
                            </div>

                            <h3>{complaint.title}</h3>

                            <div className="history-details">
                                <div className="history-detail">
                                    <span>DESCRIPTION</span>
                                    <p>{complaint.description}</p>
                                </div>

                                <div className="history-detail">
                                    <span>STATUS</span>
                                    <strong>
                                        {complaint.status || "PENDING"}
                                    </strong>
                                </div>
                            </div>

                            <Link
                                to={`/complaint/${complaint.id}/timeline`}
                                className="timeline-btn"
                            >
                                View Timeline →
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default CitizenComplaintHistory;