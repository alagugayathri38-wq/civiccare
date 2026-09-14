import "../styles/AdminDashboard.css";
import { useEffect, useState } from "react";
import api from "../services/api";
import AdminHeader from "../components/AdminHeader";

import {
    FaUsers,
    FaClipboardList,
    FaCheckCircle,
    FaClock,
    FaExclamationTriangle,
    FaCity,
    FaMapMarkerAlt,
    FaBell
} from "react-icons/fa";

function AdminDashboard() {

    const [users, setUsers] = useState([]);

    const [stats, setStats] = useState({
        totalComplaints: 0,
        pendingComplaints: 0,
        inProgressComplaints: 0,
        resolvedComplaints: 0,
        escalatedComplaints: 0
    });

    useEffect(() => {
        fetchUsers();
        loadDashboard();
    }, []);

    const fetchUsers = async () => {

        try {

            const response = await api.get("/users");

            setUsers(response.data);

        } catch (error) {

            console.log(
                "Error Fetching Users:",
                error
            );

        }
    };

    const loadDashboard = async () => {

        try {

            const response =
                await api.get("/complaints/dashboard");

            setStats(response.data);

        } catch (error) {

            console.log(
                "Error Fetching Dashboard:",
                error
            );

        }
    };

    return (
        <div className="admin-container">

            {/* FIXED ADMIN HEADER */}

            <AdminHeader />

            <main className="content">

                {/* DASHBOARD TITLE */}

                <div className="dashboard-heading">

                    <div>
                        <span className="dashboard-label">
                            CIVICCARE ADMINISTRATION
                        </span>

                        <h1>
                            Admin Dashboard
                        </h1>

                        
                    </div>

                </div>


                {/* STATISTICS */}

                <div className="cards">

                    <div className="card">

                        <FaUsers className="icon" />

                        <h2>
                            Total Users
                        </h2>

                        <h3>
                            {users.length}
                        </h3>

                    </div>


                    <div className="card">

                        <FaClipboardList className="icon" />

                        <h2>
                            Total Complaints
                        </h2>

                        <h3>
                            {stats.totalComplaints}
                        </h3>

                    </div>


                    <div className="card">

                        <FaClock className="icon" />

                        <h2>
                            Pending
                        </h2>

                        <h3>
                            {stats.pendingComplaints}
                        </h3>

                    </div>


                    <div className="card">

                        <FaClock className="icon" />

                        <h2>
                            In Progress
                        </h2>

                        <h3>
                            {stats.inProgressComplaints}
                        </h3>

                    </div>


                    <div className="card">

                        <FaCheckCircle className="icon" />

                        <h2>
                            Resolved
                        </h2>

                        <h3>
                            {stats.resolvedComplaints}
                        </h3>

                    </div>


                    <div className="card">

                        <FaExclamationTriangle className="icon" />

                        <h2>
                            Escalated
                        </h2>

                        <h3>
                            {stats.escalatedComplaints}
                        </h3>

                    </div>

                </div>


                {/* ABOUT CIVICCARE */}

                <section className="about-civiccare">

                    <div className="about-civiccare-header">

                        <div className="about-icon">
                            <FaCity />
                        </div>

                        <div>
                            <span className="section-label">
                                ABOUT CIVICCARE
                            </span>

                            <h2>
                                Smart Public Issue Management System
                            </h2>
                        </div>

                    </div>


                    <div className="about-civiccare-content">

                        <div className="about-description">

                            <p>
                                <strong>CivicCare</strong> is a digital
                                platform designed to connect citizens
                                with administrators for efficient
                                reporting and management of public
                                issues.
                            </p>

                            <p>
                                Citizens can report civic problems such
                                as <strong>road damage, water supply,
                                electricity, sanitation</strong> and
                                other public service issues. Complaints
                                can include descriptions, locations and
                                supporting images to help administrators
                                understand the reported problem.
                            </p>

                            <p>
                                Administrators can review complaints,
                                manage priorities, assign departments,
                                update complaint status, add remarks
                                and monitor the overall performance of
                                complaint resolution through a
                                centralized dashboard.
                            </p>

                        </div>


                        <div className="about-features">

                            <h3>
                                Key Capabilities
                            </h3>

                            <div className="feature-list">

                                <div className="feature-item">
                                    <FaClipboardList />
                                    <span>
                                        Complaint Registration
                                    </span>
                                </div>

                                <div className="feature-item">
                                    <FaMapMarkerAlt />
                                    <span>
                                        Location & Issue Tracking
                                    </span>
                                </div>

                                <div className="feature-item">
                                    <FaExclamationTriangle />
                                    <span>
                                        Priority & Category Management
                                    </span>
                                </div>

                                <div className="feature-item">
                                    <FaUsers />
                                    <span>
                                        Department Assignment
                                    </span>
                                </div>

                                <div className="feature-item">
                                    <FaCheckCircle />
                                    <span>
                                        Complaint Resolution & Feedback
                                    </span>
                                </div>

                                <div className="feature-item">
                                    <FaBell />
                                    <span>
                                        Notification System
                                    </span>
                                </div>

                            </div>

                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default AdminDashboard;