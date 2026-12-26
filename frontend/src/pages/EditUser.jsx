
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../services/api";
import "../styles/Users.css";

function EditUser() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user: currentUser } = useSelector((state) => state.auth);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("user");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const isCurrentUser = currentUser?._id === id;

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await api.get("/users");
                const selectedUser = response.data.users.find(
                    (item) => item._id === id
                );

                if (!selectedUser) {
                    setError("User not found.");
                    return;
                }

                setName(selectedUser.name);
                setEmail(selectedUser.email);
                setRole(selectedUser.role);
            } catch {
                setError("Failed to load user.");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await api.put(`/users/${id}`, {
                name,
                email,
                role
            });

            navigate("/admin/users");
        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to update user."
            );
        }
    };

    if (loading) return <p>Loading user...</p>;

    if (error && !name) {
        return <p className="error-message">{error}</p>;
    }

    return (
        <div className="user-form-page">
            <h1>Edit User</h1>

            <form className="user-form" onSubmit={handleSubmit}>
                {error && <p className="error-message">{error}</p>}

                <label>Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label>Role</label>
                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    disabled={isCurrentUser}
                >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>

                {isCurrentUser && (
                    <p>You cannot change your own admin role.</p>
                )}

                <div className="user-form-actions">
                    <button type="submit">Save Changes</button>

                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={() => navigate("/admin/users")}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
export default EditUser;
