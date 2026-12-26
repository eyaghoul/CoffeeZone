import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import ReviewsSection from "../components/ReviewsSection";
import "../styles/ProductDetails.css";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { user } = useSelector((state) => state.auth);

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reviews, setReviews] = useState([]);
    const [isFavorited, setIsFavorited] = useState(false);
    const [favLoading, setFavLoading] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/products/${id}`);
                setProduct(res.data.product || res.data);
            } catch {
                setError("Product not found.");
            } finally {
                setLoading(false);
            }
        };

        const fetchReviews = async () => {
            try {
                const res = await api.get(`/reviews/${id}`);
                setReviews(res.data);
            } catch {
                // don't break page if reviews fail
            }
        };

        const fetchFavorites = async () => {
            if (!user) return;
            try {
                const res = await api.get("/favorites");
                const favIds = res.data.map((p) => p._id.toString());
                setIsFavorited(favIds.includes(id));
            } catch {
                // ignore
            }
        };

        fetchProduct();
        fetchReviews();
        fetchFavorites();
    }, [id, user]);

    const handleToggleFavorite = async () => {
        if (!user) return navigate("/login");
        try {
            setFavLoading(true);
            await api.post(`/favorites/${id}`);
            setIsFavorited((prev) => !prev);
        } catch (err) {
            alert(err.response?.data?.message || "Failed to update favorites.");
        } finally {
            setFavLoading(false);
        }
    };

    if (loading) return <p className="details-message">Loading...</p>;
    if (error) return <p className="details-message">{error}</p>;

    return (
        <div className="product-details-page">
            <button className="back-btn" onClick={() => navigate("/menu")}>
                ← Back to Menu
            </button>

            <div className="product-details">
                <img src={product.image || "/placeholder.png"} alt={product.name} />

                <div className="details-info">
                    <span className="details-category">{product.category?.name}</span>
                    <h1>{product.name}</h1>
                    <p>{product.description}</p>
                    <h2>{product.price} TND</h2>

                    <div className="details-buttons">
                        <button className="details-cart-btn" onClick={() => addToCart(product)}>
                            Add to Cart
                        </button>
                        <button
                            className={`fav-btn ${isFavorited ? "favorited" : ""}`}
                            onClick={handleToggleFavorite}
                            disabled={favLoading}
                        >
                            {isFavorited ? "♥ Saved" : "♡ Save"}
                        </button>
                    </div>
                </div>
            </div>

            <ReviewsSection
                productId={id}
                reviews={reviews}
                setReviews={setReviews}
                user={user}
            />
        </div>
    );
}

export default ProductDetails;
