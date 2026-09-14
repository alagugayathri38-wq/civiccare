import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";
import logo from "../assets/logo.jpg";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post("/users/login", {
                email,
                password
            });

            console.log("Backend Response:", response.data);

            const user = response.data;

            console.log(JSON.stringify(user, null, 2));

            if (!user) {
                alert("No user returned from backend");
                return;
            }

            // Save complete user details
            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );

            // Save user ID
            localStorage.setItem(
                "userId",
                user.id
            );

            // Save role
            localStorage.setItem(
                "role",
                user.role
            );

            // Save email
            localStorage.setItem(
                "email",
                user.email
            );

            console.log(
                "Saved User:",
                localStorage.getItem("user")
            );

            console.log(
                "Saved User ID:",
                localStorage.getItem("userId")
            );

            console.log(
                "Saved Role:",
                localStorage.getItem("role")
            );

            console.log(
                "Saved Email:",
                localStorage.getItem("email")
            );

            // Navigate according to role
            if (user.role === "ADMIN") {

                navigate("/admin");

            } else {

                navigate("/citizen");

            }

        } catch (error) {

            console.error(
                "Login Error:",
                error
            );

            if (error.response) {

                console.log(
                    "Backend Error:",
                    error.response.data
                );
            }

            alert("Login Failed");
        }
    };


    return (

        <div className="login-container">

            {/* =================================
                BACKGROUND IMAGE
            ================================= */}

            <div className="login-background"></div>


            {/* =================================
                CIVICCARE LOGO
            ================================= */}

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


            {/* =================================
                CENTER CONTENT
            ================================= */}

            <div className="login-center">

                {/* =================================
                    LOGIN FORM
                ================================= */}

                <form
                    className="login-box"
                    onSubmit={handleLogin}
                >

                    <h2>
                        Welcome Back
                    </h2>


                    <p className="login-subtitle">
                        Login to continue to CivicCare
                    </p>


                    {/* =================================
                        EMAIL
                    ================================= */}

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


                    {/* =================================
                        PASSWORD
                    ================================= */}

                    <div className="input-group">

                        <label>
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            required
                        />

                    </div>


                    {/* =================================
                        LOGIN BUTTON
                    ================================= */}

                    <button
                        type="submit"
                        className="login-button"
                    >
                        Login
                    </button>


                    {/* =================================
                        REGISTER
                    ================================= */}

                    <p className="register-link">

                        Don't have an account?{" "}

                        <span
                            onClick={() =>
                                navigate("/register")
                            }
                        >
                            Register
                        </span>

                    </p>

                </form>


                {/* =================================
                    PHRASE
                ================================= */}

                <div className="brand-message">

                    <h1>
                        Your Concern. Our Commitment.
                    </h1>

                </div>

            </div>

        </div>
    );
}

export default Login;