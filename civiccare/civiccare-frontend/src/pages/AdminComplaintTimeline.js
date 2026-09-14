import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/ComplaintTimeline.css";

function AdminComplaintTimeline() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [history, setHistory] = useState([]);

    const loadHistory = useCallback(async () => {
        try {
            const response = await api.get(`/history/complaint/${id}`);
            setHistory(response.data);
        } catch (error) {
            console.log(error);
        }
    }, [id]);

    useEffect(() => {
        loadHistory();
    }, [loadHistory]);

    return (
        <div className="timeline-container">

            <button
                className="back-history-btn"
                onClick={() => navigate(`/admin/complaint/${id}`)}
            >
                ← Back to Complaint
            </button>

            <div className="timeline-header">
                <h2>Complaint Timeline</h2>
            </div>

            {history.length === 0 ? (
                <div className="timeline-empty">
                    <h3>No History Available</h3>
                    <p>
                        No timeline updates are available for this complaint.
                    </p>
                </div>
            ) : (
                <div className="timeline">

                    {history.map((item, index) => (
                        <div
                            className="timeline-item"
                            key={item.id}
                        >

                            <div className="timeline-marker">
                                <div className="circle">
                                    {index + 1}
                                </div>
                            </div>

                            <div className="timeline-content">

                                <div className="timeline-content-header">

                                    <h4>{item.action}</h4>

                                    <span className="timeline-date">
                                        {new Date(
                                            item.timestamp
                                        ).toLocaleString()}
                                    </span>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default AdminComplaintTimeline;