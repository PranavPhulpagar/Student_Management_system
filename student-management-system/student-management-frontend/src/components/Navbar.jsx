import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const username = localStorage.getItem("username");
    const role = localStorage.getItem("role");

    const isAdmin = role === "ADMIN";

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("role");

        window.location.href = "/";

    };

    return (

        <nav className="navbar navbar-expand-lg app-navbar">

            <div className="container">

                <button
                    className="navbar-brand app-brand border-0 bg-transparent"
                    onClick={() => navigate("/dashboard")}
                >
                    <span className="brand-icon">
                        🎓
                    </span>

                    <span>
                        Student<span>Hub</span>
                    </span>

                </button>

                <div className="d-flex align-items-center gap-3">

                    <button
                        className="btn nav-dashboard-btn"
                        onClick={() => navigate("/dashboard")}
                    >
                        Dashboard
                    </button>

                    {isAdmin && (
                        <button
                            className="btn nav-admin-btn"
                            onClick={() => navigate("/users")}
                        >
                            👥 Users
                        </button>
                    )}

                    <div
                        className="user-profile"
                        role="button"
                        onClick={() => navigate("/profile")}
                        style={{ cursor: "pointer" }}
                        title="View profile"
                    >

                        <div className="user-avatar">
                            {username
                                ? username.charAt(0).toUpperCase()
                                : "U"}
                        </div>

                        <div className="d-none d-md-block">

                            <div className="user-name">
                                {username || "User"}
                            </div>

                            <div
                                className={`user-role ${
                                    isAdmin
                                        ? "admin-role"
                                        : "user-role"
                                }`}
                            >
                                {role || "USER"}
                            </div>

                        </div>

                    </div>

                    <button
                        className="btn btn-outline-danger logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;