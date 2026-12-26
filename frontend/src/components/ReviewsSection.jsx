import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Reviews.css";

function ReviewsSection({ productId, reviews, setReviews, user }) {
    const navigate = useNavigate();
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [reviewError, setReviewError] = useState("");
    const [reviewSuccess, setReviewSuccess] = useState("");
    const [reviewLoading, setReviewLoading] = useState(false);

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        setReviewError("");
        setReviewSuccess("");
        try {
            setReviewLoading(true);
            const response = await api.post("/reviews", {
                product: productId,
                rating: Number(rating),
                comment,
            });
            setReviews((prev) => [...prev, response.data.review]);
            setComment("");
            setRating(5);
            setReviewSuccess("Review submitted!");
        } catch (err) {
            setReviewError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to submit review."
            );
        } finally {
            setReviewLoading(false);
        }
    };

    const handleDeleteReview = async (reviewId) => {
        if (!window.confirm("Delete this review?")) return;
        try {
            await api.delete(`/reviews/${reviewId}`);
            setReviews((prev) => prev.filter((r) => r._id !== reviewId));
        } catch (err) {
            alert(err.response?.data?.message || "Failed to delete review.");
        }
    };

    // user.id is what Redux stores (from JWT payload), review.user._id is from DB
    const canDelete = (review) =>
        user && (user.id === review.user?._id?.toString() || user.role === "admin");

    return (
        <div className="reviews-section">
            <h2>Customer Reviews ({reviews.length})</h2>

            {reviews.length === 0 ? (
                <p className="no-reviews">No reviews yet. Be the first!</p>
            ) : (
                <div className="reviews-list">
                    {reviews.map((review) => (
                        <div className="review-card" key={review._id}>
                            <div className="review-header">
                                <strong>{review.user?.name || "User"}</strong>
                                <span className="review-rating">
                                    {"★".repeat(review.rating)}
                                    {"☆".repeat(5 - review.rating)}
                                </span>
                            </div>
                            <p>{review.comment}</p>
                            <div className="review-footer">
                                <span className="review-date">
                                    {new Date(review.createdAt).toLocaleDateString()}
                                </span>
                                {canDelete(review) && (
                                    <button
                                        className="delete-review-btn"
                                        onClick={() => handleDeleteReview(review._id)}
                                        title="Delete review"
                                    >
                                        🗑
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {user ? (
                <form className="review-form" onSubmit={handleReviewSubmit}>
                    <h3>Leave a Review</h3>

                    {reviewError && <p className="review-error">{reviewError}</p>}
                    {reviewSuccess && <p className="review-success">{reviewSuccess}</p>}

                    <label>Rating</label>
                    <select value={rating} onChange={(e) => setRating(e.target.value)}>
                        <option value={5}>★★★★★ (5)</option>
                        <option value={4}>★★★★☆ (4)</option>
                        <option value={3}>★★★☆☆ (3)</option>
                        <option value={2}>★★☆☆☆ (2)</option>
                        <option value={1}>★☆☆☆☆ (1)</option>
                    </select>

                    <label>Comment</label>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your experience..."
                        maxLength={200}
                        required
                    />

                    <button type="submit" disabled={reviewLoading}>
                        {reviewLoading ? "Submitting..." : "Submit Review"}
                    </button>
                </form>
            ) : (
                <p className="login-to-review">
                    <span onClick={() => navigate("/login")}>Login</span> to leave a review.
                </p>
            )}
        </div>
    );
}

export default ReviewsSection;
