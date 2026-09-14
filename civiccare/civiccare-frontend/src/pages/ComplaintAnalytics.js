import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/ComplaintAnalytics.css";

import AnalyticsCharts from "../components/AnalyticsCharts";
import AdminHeader from "../components/AdminHeader";

function ComplaintAnalytics() {

    const [dashboard, setDashboard] = useState({});
    const [topCategory, setTopCategory] = useState("");
    const [topLocation, setTopLocation] = useState("");
    const [resolution, setResolution] = useState(0);
    const [reopened, setReopened] = useState(0);
    const [department, setDepartment] = useState("");
    const [supported, setSupported] = useState(null);

    useEffect(() => {
        loadAnalytics();
    }, []);

    const loadAnalytics = async () => {

        try {

            const dashboardRes =
                await api.get("/complaints/dashboard");

            setDashboard(dashboardRes.data);

            const categoryRes =
                await api.get("/complaints/analytics/top-category");

            setTopCategory(categoryRes.data);

            const locationRes =
                await api.get("/complaints/analytics/top-location");

            setTopLocation(locationRes.data);

            const resolutionRes =
                await api.get("/complaints/analytics/resolution-percentage");

            setResolution(resolutionRes.data);

            const reopenedRes =
                await api.get("/complaints/analytics/reopened");

            setReopened(reopenedRes.data);

            const departmentRes =
                await api.get("/complaints/analytics/best-department");

            setDepartment(departmentRes.data);

            const supportedRes =
                await api.get("/complaints/analytics/most-supported");

            setSupported(supportedRes.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="analytics-container">

            {/* FIXED ADMIN HEADER */}

            <AdminHeader />

            <h1>Complaint Analytics</h1>

            <div className="analytics-grid">

                <div className="card">
                    <h3>Total Complaints</h3>
                    <p>{dashboard.totalComplaints}</p>
                </div>

                <div className="card">
                    <h3>Pending</h3>
                    <p>{dashboard.pendingComplaints}</p>
                </div>

                <div className="card">
                    <h3>Resolved</h3>
                    <p>{dashboard.resolvedComplaints}</p>
                </div>

                <div className="card">
                    <h3>In Progress</h3>
                    <p>{dashboard.inProgressComplaints}</p>
                </div>

                <div className="card">
                    <h3>Escalated</h3>
                    <p>{dashboard.escalatedComplaints}</p>
                </div>

                <div className="card">
                    <h3>Top Category</h3>
                    <p>{topCategory}</p>
                </div>

                <div className="card">
                    <h3>Top Location</h3>
                    <p>{topLocation}</p>
                </div>

                <div className="card">
                    <h3>Resolution %</h3>
                    <p>{Number(resolution).toFixed(2)}%</p>
                </div>

                <div className="card">
                    <h3>Reopened</h3>
                    <p>{reopened}</p>
                </div>

                <div className="card">
                    <h3>Best Department</h3>
                    <p>{department}</p>
                </div>

                <div className="card">

                    <h3>Most Supported Complaint</h3>

                    {supported && (
                        <>
                            <p>
                                <b>{supported.title}</b>
                            </p>

                            <p>
                                Supports : {supported.supportCount}
                            </p>
                        </>
                    )}

                </div>

            </div>

            <AnalyticsCharts dashboard={dashboard} />

        </div>
    );
}

export default ComplaintAnalytics;