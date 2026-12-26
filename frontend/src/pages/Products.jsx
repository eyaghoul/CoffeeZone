
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Products.css";

function Products() {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();
    const fetchProducts = async () => {
        try {
            const response = await api.get("/products");
            setProducts(response.data.products || response.data);
        } catch {
            setError("Unable to load products.");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) return;
        try {
            await api.delete(`/products/${id}`);
            setMessage("Product deleted successfully!");
            setError("");
            fetchProducts();
        } catch (error) {
            setError(error.response?.data?.message || "Unable to delete product.");
        }
    };
    return (
        <div className="admin-dashboard">
            <div className="products-header">
                <div>
                    <h1>Products</h1>
                    <p>Manage your CoffeeZone products.</p>
                </div>
                <button onClick={() => navigate("/admin/products/create")}>
                    + Add Product
                </button>
            </div>
            {error && <p className="error-message">{error}</p>}
            {message && <p>{message}</p>}

            <section className="admin-section">
                <h2>All Products ({products.length})</h2>

                <div className="admin-products">
                    {products.map((product) => (
                        <div className="admin-product" key={product._id}>
                            <img
                                src={product.image || "/placeholder.png"}
                                alt={product.name}
                                className="admin-product-image"
                            />

                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p>{product.description}</p>
                                <strong>{product.price} TND</strong>
                                <p>Category: {product.category?.name || "Uncategorized"}</p>
                            </div>

                            <div className="product-actions">
                                <button className="edit-btn" onClick={() => navigate(`/admin/products/edit/${product._id}`)}>
                                    Edit
                                </button>
                                <button className="delete-btn" onClick={() => handleDelete(product._id)}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Products;
