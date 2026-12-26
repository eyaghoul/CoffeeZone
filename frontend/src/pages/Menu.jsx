import { useEffect, useState } from "react";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import "../styles/Menu.css";
import { useNavigate } from "react-router-dom";

function Menu() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productsRes, categoriesRes] = await Promise.all([
                    api.get("/products"),
                    api.get("/categories")
                ]);
                setProducts(productsRes.data.products || productsRes.data);
                setCategories(categoriesRes.data.categories || categoriesRes.data);
            } catch (err) {
                setError("Failed to fetch menu. Please try again later.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const filteredProducts =
        selectedCategory === "all"
            ? products
            : products.filter((p) => p.category?._id === selectedCategory);

    if (loading) return <div className="loading">Loading...</div>;
    if (error) return <p className="menu-message">{error}</p>;

    return (
        <div className="menu-page">
            <h1>Our Coffee Menu</h1>
            <p className="menu-subtitle">
                Discover your favorite coffees and pâtisseries.
            </p>

            <div className="category-filters">
                <button
                    className={selectedCategory === "all" ? "active" : ""}
                    onClick={() => setSelectedCategory("all")}
                >
                    All
                </button>

                {categories.map((category) => (
                    <button
                        key={category._id}
                        className={selectedCategory === category._id ? "active" : ""}
                        onClick={() => setSelectedCategory(category._id)}
                    >
                        {category.name}
                    </button>
                ))}
            </div>

            {filteredProducts.length === 0 ? (
                <p className="menu-message">No products found in this category.</p>
            ) : (
                <div className="menu-container">
                    {filteredProducts.map((product) => (
                        <div className="product-card" key={product._id}>
                            <img
                                src={product.image || "/placeholder.png"}
                                alt={product.name}
                            />
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p>{product.description}</p>
                                <span className="product-price">{product.price} TND</span>
                                <button
                                    className="details-btn"
                                    onClick={() => navigate(`/product/${product._id}`)}
                                >
                                    View Details
                                </button>
                                <button
                                    className="add-cart-btn"
                                    onClick={() => addToCart(product)}
                                >
                                    Add to Order
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Menu;
