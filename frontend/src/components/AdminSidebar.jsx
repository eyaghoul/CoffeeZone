import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/AuthSlice";
import "../styles/AdminSidebar.css";
import api from "../services/api";
import logo from "../assets/logo.png";
function AdminSidebar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
    try {
        await api.post("/auth/logout");
    } catch (error) {
        console.error("Logout error:", error);
    } finally {
        dispatch(logout());
        navigate("/login", { replace: true });
    }
};
    

    return (
        <aside className="admin-sidebar">
            <h2>CoffeeZone</h2>

            <nav>
                <div className="admin-logo">
                <Link to="/admin">
                    <img src={logo} alt="CoffeeZone" />
                </Link>
</div>
                <NavLink to="/admin" end>Dashboard</NavLink>
                <NavLink to="/admin/products">Products</NavLink>
                <NavLink to="/admin/categories">Categories</NavLink>
                <NavLink to="/admin/orders">Orders</NavLink>
                <NavLink to="/admin/users">Users</NavLink>
            </nav>

            <button onClick={handleLogout}>Logout</button>
        </aside>
    );
}

export default AdminSidebar;