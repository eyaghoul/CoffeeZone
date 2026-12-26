import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/AuthSlice";
import "../styles/Navbar.css";
import logo from "../assets/logo.png";
function Navbar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                <img src={logo} alt="CoffeeZone Logo" />
            </Link>

            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/menu">Menu</NavLink>

                {user ? (
                    <>
                        <NavLink to="/cart">Cart</NavLink>
                        <NavLink to="/my-orders">My Orders</NavLink>
                        <span className="welcome-user">Hi, {user.name}</span>
                        <button className="logout-btn" onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <button className="login-btn" onClick={() => navigate("/login")}>Login</button>
                        <button className="register-btn" onClick={() => navigate("/register")}>Register</button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;