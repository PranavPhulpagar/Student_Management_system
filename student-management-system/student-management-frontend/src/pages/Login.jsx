import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    // =========================================================
    // LOGIN
    // =========================================================

    const handleLogin = async (e) => {

        e.preventDefault();

        if (!username.trim() || !password.trim()) {
            alert("Please enter username and password.");
            return;
        }

        try {

            setLoading(true);

            const response = await loginUser({
                username,
                password
            });

            // The backend already returns the authoritative
            // username + role in the response body (see
            // AuthResponse / AuthService#login) - there's no
            // need to guess it from the JWT, which only carries
            // the subject, issued-at, and expiry claims.
            const { token, username: loggedInUsername, role } = response.data;

            localStorage.setItem("token", token);
            localStorage.setItem("username", loggedInUsername);
            localStorage.setItem("role", role);

            navigate("/dashboard", { replace: true });

        } catch (error) {

            console.error("Login error:", error);

            localStorage.removeItem("token");
            localStorage.removeItem("username");
            localStorage.removeItem("role");

            if (error.response?.status === 401) {
                alert("Invalid Username or Password.");
            } else {
                alert("Unable to login. Please check the server.");
            }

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
                        Welcome Back
                    </h2>

                    <p className="text-muted">
                        Sign in to Student Management System
                    </p>

                </div>

                <form onSubmit={handleLogin}>

                    <div className="mb-3">
                        <label className="form-label">Username</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            disabled={loading}
                            autoFocus
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={loading}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2"></span>
                                Logging in...
                            </>
                        ) : (
                            "Login"
                        )}
                    </button>

                </form>

                <p className="text-center mt-3 mb-0">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-decoration-none">
                        Register
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Login;
