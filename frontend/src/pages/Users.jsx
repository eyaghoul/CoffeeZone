
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../services/api";
import "../styles/Users.css";

function Users() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const { user: currentUser } = useSelector((state) => state.auth);

    const fetchUsers = async () => {
        try {
            const response = await api.get("/users");
            setUsers(response.data);
        } catch {
            setError("Failed to load users.");
        }
    };

    useEffect(() => {
        const loadUsers = async () => {
            await fetchUsers();
        };

        loadUsers();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) {
            return;
        }

        try {
            await api.delete(`/users/${id}`);
            setUsers((currentUsers) =>
                currentUsers.filter((user) => user._id !== id)
            );
        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete user.");
        }
    };

    return (
        <div className="users-page">
            <h1>Users Management</h1>
            <p>View and manage registered users.</p>

            {error && <p className="error-message">{error}</p>}

            <div className="users-list">
                {users.map((item) => (
                    <div className="user-card" key={item._id}>
                        <div className="user-info">
                            <h3>{item.name}</h3>
                            <p>{item.email}</p>
                            <span className={`user-role ${item.role}`}>
                                {item.role}
                            </span>
                            <p>
                                Joined:{" "}
                                {new Date(item.createdAt).toLocaleDateString()}
                            </p>
                        </div>

                        <div className="user-actions">
                            <button
                                className="edit-btn"
                                onClick={() =>
                                    navigate(`/admin/users/edit/${item._id}`)
                                }
                            >
                                Edit
                            </button>

                            <button
                                className="delete-btn"
                                disabled={item._id === currentUser?._id}
                                onClick={() => handleDelete(item._id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {users.length === 0 && !error && (
                <p>No users found.</p>
            )}
        </div>
    );
}
export default Users;
