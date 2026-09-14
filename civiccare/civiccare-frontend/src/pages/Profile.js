import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Profile.css";
import logo from "../assets/logo.jpg";
import AdminHeader from "../components/AdminHeader";

function Profile() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const role = localStorage.getItem("role");
    const isAdmin = role === "ADMIN";

    useEffect(() => {
        const userId = localStorage.getItem("userId");

        if (!userId) {
            navigate("/");
            return;
        }

        const fetchUser = async () => {
            try {
                const response = await api.get(`/users/${userId}`);

                setUser(response.data);

                setName(response.data.name || "");
                setEmail(response.data.email || "");

                localStorage.setItem(
                    "user",
                    JSON.stringify(response.data)
                );

                localStorage.setItem(
                    "email",
                    response.data.email || ""
                );

                localStorage.setItem(
                    "role",
                    response.data.role || ""
                );
            } catch (error) {
                console.error(
                    "Profile Error:",
                    error.response?.data || error.message
                );
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [navigate]);

    const handleEdit = () => {
        setName(user.name || "");
        setEmail(user.email || "");
        setMessage("");
        setEditing(true);
    };

    const handleCancel = () => {
        setName(user.name || "");
        setEmail(user.email || "");
        setMessage("");
        setEditing(false);
    };

    const handleSave = async () => {
        if (!name.trim()) {
            setMessage("Name cannot be empty.");
            return;
        }

        if (!email.trim()) {
            setMessage("Email cannot be empty.");
            return;
        }

        const userId = localStorage.getItem("userId");

        try {
            setSaving(true);
            setMessage("");

            const response = await api.put(
                `/users/${userId}/profile`,
                {
                    name: name.trim(),
                    email: email.trim()
                }
            );

            setUser(response.data);

            setName(response.data.name || "");
            setEmail(response.data.email || "");

            localStorage.setItem(
                "user",
                JSON.stringify(response.data)
            );

            localStorage.setItem(
                "email",
                response.data.email || ""
            );

            setEditing(false);

            setMessage("Profile updated successfully.");
        } catch (error) {
            console.error(
                "Update Profile Error:",
                error.response?.data || error.message
            );

            setMessage("Failed to update profile.");
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("userId");
        localStorage.removeItem("role");
        localStorage.removeItem("email");

        navigate("/");
    };

    if (loading) {
        return (
            <>
                {isAdmin && <AdminHeader />}

                <div className="profile-container">
                    <div className="profile-background"></div>

                    {!isAdmin && (
                        <button
                            className="citizen-profile-back"
                            onClick={() => navigate("/citizen")}
                        >
                            ← Back to Dashboard
                        </button>
                    )}

                    <div className="profile-loading">
                        Loading Profile...
                    </div>
                </div>
            </>
        );
    }

    if (!user) {
        return (
            <>
                {isAdmin && <AdminHeader />}

                <div className="profile-container">
                    <div className="profile-background"></div>

                    {!isAdmin && (
                        <button
                            className="citizen-profile-back"
                            onClick={() => navigate("/citizen")}
                        >
                            ← Back to Dashboard
                        </button>
                    )}

                    <div className="profile-loading">
                        Unable to load profile.
                    </div>
                </div>
            </>
        );
    }

    const firstLetter = name
        ? name.charAt(0).toUpperCase()
        : "C";

    return (
        <>
            {/* ADMIN HEADER — ADMIN ONLY */}
            {isAdmin && <AdminHeader />}

            <div
                className={`profile-container ${
                    !isAdmin ? "citizen-profile-page" : ""
                }`}
            >
                <div className="profile-background"></div>

                {/* CITIZEN BACK BUTTON */}
                {!isAdmin && (
                    <button
                        className="citizen-profile-back"
                        onClick={() => navigate("/citizen")}
                    >
                        ← Back to Dashboard
                    </button>
                )}

                {!isAdmin && (
    <div className="civiccare-logo">
        <div className="logo-image">
            <img
                src={logo}
                alt="CivicCare Logo"
            />
        </div>

        <span>
            CivicCare
        </span>
    </div>
)}

                <div className="profile-content">

                    <div className="profile-box">

                        <div className="profile-header">

                            <div className="profile-avatar">
                                {firstLetter}
                            </div>

                            <h2>
                                {editing
                                    ? "Edit Profile"
                                    : user.name}
                            </h2>

                            

                        </div>

                        <div className="profile-details">

                            <div className="profile-item">

                                <span className="profile-label">
                                    Full Name
                                </span>

                                {editing ? (
                                    <input
                                        className="profile-edit-input"
                                        type="text"
                                        value={name}
                                        onChange={(e) =>
                                            setName(e.target.value)
                                        }
                                        disabled={saving}
                                    />
                                ) : (
                                    <span className="profile-value">
                                        {user.name}
                                    </span>
                                )}

                            </div>

                            <div className="profile-item">

                                <span className="profile-label">
                                    Email
                                </span>

                                {editing ? (
                                    <input
                                        className="profile-edit-input"
                                        type="email"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        disabled={saving}
                                    />
                                ) : (
                                    <span className="profile-value">
                                        {user.email}
                                    </span>
                                )}

                            </div>

                            <div className="profile-item">

                                <span className="profile-label">
                                    Account Type
                                </span>

                                <span className="profile-value">
                                    {user.role === "ADMIN"
                                        ? "Administrator"
                                        : "Citizen"}
                                </span>

                            </div>

                        </div>

                        {!editing ? (
                            <div className="profile-actions">

                                <button
                                    className="profile-button edit-profile-button"
                                    onClick={handleEdit}
                                >
                                    Edit Profile
                                </button>

                                <button
                                    className="profile-button logout-button"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>

                            </div>
                        ) : (
                            <div className="profile-actions">

                                <button
                                    className="profile-button edit-profile-button"
                                    onClick={handleSave}
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : "Save Changes"}
                                </button>

                                <button
                                    className="profile-button logout-button"
                                    onClick={handleCancel}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                            </div>
                        )}

                        {message && (
                            <p className="profile-status-message">
                                {message}
                            </p>
                        )}

                    </div>

                    <div className="profile-message">

                        <h1>
                            Your Concern. Our Commitment.
                        </h1>

                    </div>

                </div>
            </div>
        </>
    );
}

export default Profile;