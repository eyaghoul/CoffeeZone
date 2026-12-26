import { Link } from "react-router-dom";
import "../styles/AdminDashboard.css";
import coffeeImage from "../assets/coffee3.png";

function AdminDashboard() {
    return (
        <div className="admin-home">

            <section className="admin-hero">
                <div className="admin-hero-content">
                    <p className="admin-hero-subtitle">
                        COFFEEZONE ADMIN PANEL
                    </p>

                    <h1>
                        Welcome Back!
                        <span> Manage Your Coffee Shop</span>
                    </h1>

                    <p className="admin-hero-description">
                        Manage your products, categories, orders and users
                        easily from one place.
                    </p>

                    <div className="admin-hero-buttons">
                        <Link to="/admin/products" className="admin-btn-primary">
                            Manage Products
                        </Link>

                        <Link to="/admin/orders" className="admin-btn-secondary">
                            View Orders
                        </Link>
                    </div>
                </div>

                <div className="admin-hero-image">
                    <img src={coffeeImage} alt="Coffee cup" />
                </div>
            </section>

            <section className="admin-features">
                <h2>Manage Your CoffeeZone</h2>

                <div className="admin-features-container">

                    <Link to="/admin/products" className="admin-feature-card">
                        <h3>Products</h3>
                        <p>Add, edit and delete your coffee products.</p>
                    </Link>

                    <Link to="/admin/categories" className="admin-feature-card">
                        <h3>Categories</h3>
                        <p>Organize your products into categories.</p>
                    </Link>

                    <Link to="/admin/orders" className="admin-feature-card">
                        <h3>Orders</h3>
                        <p>View customer orders and update their status.</p>
                    </Link>

                    <Link to="/admin/users" className="admin-feature-card">
                        <h3>Users</h3>
                        <p>View and manage registered users.</p>
                    </Link>

                </div>
            </section>

        </div>
    );
}

export default AdminDashboard;