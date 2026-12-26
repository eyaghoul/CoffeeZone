import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import "../styles/MyFavorites.css";

function MyFavorites() {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const fetchFavorites = async () => {
        try {
            const response = await api.get("/favorites");
            setFavorites(response.data);
        } catch {
            setError("Failed to load your favorites.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFavorites();
    }, []);

    const handleRemove = async (productId) => {
        try {
            await api.post(`/favorites/${productId}`);
            setFavorites((prev) => prev.filter((p) => p._id !== productId));
        } catch {
            alert("Failed to remove from favorites.");
        }
    };

    if (loading) return <p className="favorites-message">Loading...</p>;
    if (error) return <p className="favorites-message">{error}</p>;

    return (
        <div className="favorites-page">
            <h1>My Favorites ♥</h1>

            {favorites.length === 0 ? (
                <p className="favorites-message">
                    You have no favorites yet.{" "}
                    <span className="favorites-link" onClick={() => navigate("/menu")}>
                        Browse the menu
                    </span>
                </p>
            ) : (
                <div className="favorites-grid">
                    {favorites.map((product) => (
                        <div className="favorite-card" key={product._id}>
                            <img
                                src={product.image || "/placeholder.png"}
                                alt={product.name}
                                onClick={() => navigate(`/product/${product._id}`)}
                            />
                            <div className="favorite-info">
                                <h3>{product.name}</h3>
                                <p>{product.category?.name}</p>
                                <strong>{product.price} TND</strong>
                                <div className="favorite-actions">
                                    <button
                                        className="add-cart-btn"
                                        onClick={() => addToCart(product)}
                                    >
                                        Add to Cart
                                    </button>
                                    <button
                                        className="remove-fav-btn"
                                        onClick={() => handleRemove(product._id)}
                                    >
                                        ♥ Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyFavorites;
