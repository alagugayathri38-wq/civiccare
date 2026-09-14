import { useEffect, useState } from "react";
import api from "../services/api";

function ComplaintHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      console.log("User:", user);

      const complaintResponse = await api.get(`/complaints/user/${user.id}`);

      console.log("Complaints:", complaintResponse.data);

      let allHistory = [];

      for (const complaint of complaintResponse.data) {
        console.log("Fetching history for:", complaint.id);

        const historyResponse = await api.get(`/history/${complaint.id}`);

        console.log(
          "Complaint",
          complaint.id,
          "returned",
          historyResponse.data
        );

        allHistory = [...allHistory, ...historyResponse.data];
      }

      allHistory.sort(
        (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
      );

      console.log("Final History:", allHistory);

      setHistory(allHistory);
    } catch (error) {
      console.error(error);
    }
  };

  const groupedHistory = history.reduce((groups, item) => {
    if (!groups[item.complaintId]) {
      groups[item.complaintId] = [];
    }

    groups[item.complaintId].push(item);

    return groups;
  }, {});

  return (
    <div style={{ padding: "30px" }}>
      <h1>Complaint History</h1>

      {history.length === 0 ? (
        <h3>No Complaint History Found</h3>
      ) : (
        Object.entries(groupedHistory)
          .sort((a, b) => Number(b[0]) - Number(a[0]))
          .map(([complaintId, records]) => (
            <div
              key={complaintId}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "15px",
                marginBottom: "20px",
                background: "#fff",
              }}
            >
              <h3>Complaint #{complaintId}</h3>

              {records
                .sort(
                  (a, b) =>
                    new Date(b.timestamp) - new Date(a.timestamp)
                )
                .map((item) => (
                  <div
                    key={item.id}
                    style={{
                      marginTop: "10px",
                      paddingLeft: "10px",
                      borderLeft: "3px solid #0d6efd",
                    }}
                  >
                    <p>
                      <strong>Action :</strong> {item.action}
                    </p>

                    <p>
                      <strong>Date :</strong>{" "}
                      {new Date(item.timestamp).toLocaleString()}
                    </p>
                  </div>
                ))}
            </div>
          ))
      )}
    </div>
  );
}

export default ComplaintHistory;