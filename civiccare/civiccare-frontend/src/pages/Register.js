import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/Register.css";
import logo from "../assets/logo.jpg";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {

        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {

            await api.post("/users", {
                name,
                email,
                password,
                role: "CITIZEN"
            });

            alert("Registration successful! Please login.");

            navigate("/");

        } catch (error) {

            console.error("Registration Error:", error);

            if (error.response) {
                console.log(
                    "Backend Error:",
                    error.response.data
                );
            }

            alert("Registration Failed");
        }
    };

    return (

        <div className="register-container">

            <div className="register-background"></div>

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

            <div className="register-center">

                <form
                    className="register-box"
                    onSubmit={handleRegister}
                >

                    <h2>
                        Create Account
                    </h2>

                    <p className="register-subtitle">
                        Register to get started with CivicCare
                    </p>

                    <div className="input-group">

                        <label>
                            Full Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="input-group">

                        <label>
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="input-group">

                        <label>
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="input-group">

                        <label>
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="register-button"
                    >
                        Create Account
                    </button>

                    <p className="login-link">

                        Already have an account?{" "}

                        <span
                            onClick={() =>
                                navigate("/")
                            }
                        >
                            Login
                        </span>

                    </p>

                </form>

                <div className="brand-message">

                    <h1>
                        Your Concern. Our Commitment.
                    </h1>

                </div>

            </div>

        </div>
    );
}

export default Register;