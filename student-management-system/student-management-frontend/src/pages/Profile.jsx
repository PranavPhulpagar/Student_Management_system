import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import { getMyProfile, changePassword } from "../services/profileService";

function Profile() {

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {

        getMyProfile()
            .then((response) => setProfile(response.data))
            .catch((err) => console.error("Load profile error:", err))
            .finally(() => setLoading(false));

    }, []);

    const handleChangePassword = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        if (newPassword !== confirmPassword) {
            setError("New password and confirmation do not match.");
            return;
        }

        try {

            setSubmitting(true);

            await changePassword(currentPassword, newPassword);

            setSuccess("Password changed successfully!");

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

        } catch (err) {

            console.error("Change password error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to change password."
            );

        } finally {

            setSubmitting(false);
        }
    };

    return (

        <div className="dashboard-page">

            <Navbar />

            <main className="container py-4">

                <div className="dashboard-header mb-4">
                    <div>
                        <h1 className="dashboard-title">My Profile</h1>
                        <p className="dashboard-subtitle">
                            View your account details and update your password
                        </p>
                    </div>
                </div>

                <div className="welcome-card mb-4">
                    <div>
                        <h4>
                            {loading ? "Loading..." : profile?.username}
                        </h4>
                        <p>{profile?.email}</p>
                    </div>

                    {profile && (
                        <div className="role-badge">{profile.role}</div>
                    )}
                </div>

                <div className="student-records-card">
                    <div className="student-records-header">
                        <div>
                            <h4>Change Password</h4>
                            <p>Requires your current password for confirmation</p>
                        </div>
                    </div>

                    <div className="custom-modal-body">

                        {error && (
                            <div className="alert alert-danger py-2" role="alert">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="alert alert-success py-2" role="alert">
                                {success}
                            </div>
                        )}

                        <form onSubmit={handleChangePassword}>

                            <label htmlFor="current-password">Current Password</label>
                            <input
                                id="current-password"
                                type="password"
                                className="form-control"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                            />

                            <label htmlFor="new-password" className="mt-3">New Password</label>
                            <input
                                id="new-password"
                                type="password"
                                className="form-control"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />

                            <label htmlFor="confirm-password" className="mt-3">Confirm New Password</label>
                            <input
                                id="confirm-password"
                                type="password"
                                className="form-control"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />

                            <button
                                type="submit"
                                className="btn btn-primary mt-4"
                                disabled={submitting}
                            >
                                {submitting ? "Saving..." : "Update Password"}
                            </button>

                        </form>

                    </div>
                </div>

            </main>

        </div>
    );
}

export default Profile;
