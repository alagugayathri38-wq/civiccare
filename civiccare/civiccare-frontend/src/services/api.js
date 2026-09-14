import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080"
});

// Dashboard API
export const getDashboard = () => {
    return api.get("/complaints/dashboard");
};

// Complaints list (IMPORTANT NEW API)
export const getAllComplaints = () => api.get("/complaints");


export const updateComplaintStatus = (id, status) => {
    return axios.put(`http://localhost:8080/complaints/${id}/status`, {
        status: status
    });
};

export default api;