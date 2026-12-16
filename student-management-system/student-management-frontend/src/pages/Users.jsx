import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import {
    getAllUsers,
    updateUserRole,
    deleteUser,
} from "../services/userService";

function Users() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    const currentUsername = localStorage.getItem("username");

    const loadUsers = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await getAllUsers();

            setUsers(response.data);

        } catch (err) {

            console.error("Load users error:", err);

            setError("Unable to load users.");

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        loadUsers();

    }, []);

    const handleRoleChange = async (user, newRole) => {

        if (newRole === user.role) {
            return;
        }

        const confirmChange = window.confirm(
            `Change ${user.username}'s role to ${newRole}?`
        );

        if (!confirmChange) {
            return;
        }

        try {

            setUpdatingId(user.id);

            await updateUserRole(user.id, newRole);

            await loadUsers();

        } catch (err) {

            console.error("Update role error:", err);

            alert(
                err.response?.data?.message ||
                "Unable to update role."
            );

        } finally {

            setUpdatingId(null);
        }
    };

    const handleDelete = async (user) => {

        const confirmDelete = window.confirm(
            `Delete user "${user.username}"? This cannot be undone.`
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await deleteUser(user.id);

            alert("User deleted successfully!");

            loadUsers();

        } catch (err) {

            console.error("Delete user error:", err);

            alert(
                err.response?.data?.message ||
                "Unable to delete user."
            );
        }
    };

    return (

        <div className="dashboard-page">

            <Navbar />

            <main className="container py-4">

                <div className="dashboard-header mb-4">
                    <div>
                        <h1 className="dashboard-title">
                            User Management
                        </h1>

                        <p className="dashboard-subtitle">
                            View accounts and manage roles. ADMIN only.
                        </p>
                    </div>
                </div>

                <div className="student-records-card">

                    <div className="student-records-header">
                        <div>
                            <h4>All Users</h4>
                            <p>
                                {users.length} account
                                {users.length !== 1 ? "s" : ""}
                            </p>
                        </div>
                    </div>

                    {error && (
                        <div className="alert alert-danger m-3" role="alert">
                            {error}
                        </div>
                    )}

                    <div className="table-responsive">
                        <table className="table student-table mb-0">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th className="text-end">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan={5} className="text-center py-5">
                                            Loading users...
                                        </td>
                                    </tr>
                                ) : users.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="text-center py-5">
                                            No users found.
                                        </td>
                                    </tr>
                                ) : (
                                    users.map((user) => {

                                        const isSelf = user.username === currentUsername;

                                        return (
                                            <tr key={user.id}>
                                                <td>
                                                    <span className="student-id">
                                                        #{user.id}
                                                    </span>
                                                </td>

                                                <td>
                                                    <strong>{user.username}</strong>
                                                    {isSelf && (
                                                        <span className="age-badge ms-2">
                                                            You
                                                        </span>
                                                    )}
                                                </td>

                                                <td>{user.email}</td>

                                                <td>
                                                    <select
                                                        className="form-select form-select-sm"
                                                        style={{ width: "120px" }}
                                                        value={user.role}
                                                        disabled={isSelf || updatingId === user.id}
                                                        onChange={(e) =>
                                                            handleRoleChange(user, e.target.value)
                                                        }
                                                    >
                                                        <option value="USER">USER</option>
                                                        <option value="ADMIN">ADMIN</option>
                                                    </select>
                                                </td>

                                                <td className="text-end">
                                                    <button
                                                        className="btn btn-sm delete-btn"
                                                        disabled={isSelf}
                                                        onClick={() => handleDelete(user)}
                                                    >
                                                        🗑 Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                </div>

            </main>

        </div>
    );
}

export default Users;
