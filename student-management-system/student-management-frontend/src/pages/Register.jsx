import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleRegister = async (e) => {

        e.preventDefault();

        if (!username.trim() || !email.trim() || !password.trim()) {
            alert("Please fill all fields.");
            return;
        }

        try {

            setLoading(true);

            const response = await registerUser({
                username,
                email,
                password
            });

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("username", response.data.username);
            localStorage.setItem("role", response.data.role);

            alert("Account created successfully!");

            navigate("/dashboard");

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to create account."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="auth-page">

            <div className="auth-background-shape shape-one"></div>
            <div className="auth-background-shape shape-two"></div>

            <div className="auth-card">

                <div className="text-center mb-4">

                    <div className="app-logo">
                        🎓
                    </div>

                    <h2 className="fw-bold mt-3">
                        Create Account
                    </h2>

                    <p className="text-muted">
                        Join the Student Management System
                    </p>

                </div>

                <form onSubmit={handleRegister}>

                    <div className="mb-3">

                        <label className="form-label fw-semibold">
                            Username
                        </label>

                        <input
                            type="text"
                            className="form-control form-control-lg"
                            placeholder="Choose username"
                            value={username}
                            onChange={(e) =>
                                setUsername(e.target.value)
                            }
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label fw-semibold">
                            Email
                        </label>

                        <input
                            type="email"
                            className="form-control form-control-lg"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                        />

                    </div>

                    <div className="mb-4">

                        <label className="form-label fw-semibold">
                            Password
                        </label>

                        <input
                            type="password"
                            className="form-control form-control-lg"
                            placeholder="Create password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                        />

                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg w-100"
                        disabled={loading}
                    >

                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2"></span>
                                Creating...
                            </>
                        ) : (
                            "Create Account"
                        )}

                    </button>

                </form>

                <div className="text-center mt-4">

                    <span className="text-muted">
                        Already have an account?
                    </span>

                    <Link
                        to="/"
                        className="ms-2 fw-semibold text-decoration-none"
                    >
                        Sign In
                    </Link>

                </div>

            </div>

        </div>

    );
}

export default Register;