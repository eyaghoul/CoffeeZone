const Review = require("../models/reviewModel");
const Product = require("../models/productModel");

const createReview = async (req, res) => {
    try {
        const { product, rating, comment } = req.body;
        if (!product || !rating || !comment) {
            return res.status(400).json({
                message: "Please provide product, rating and comment for the review"
            });
        }
        const existingProduct = await Product.findById(product);
        if (!existingProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }
        const review = await Review.create({
            user: req.user._id,
            product,
            rating,
            comment
        });
        res.status(201).json({
            message: "Review created successfully",
            review
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create review",
            error: error.message
        });
    }
};

const getProductReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ product: req.params.productId }).populate("user", "name email");
        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve reviews",
            error: error.message
        });
    }
};

const deleteReview = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);
        if (!review) {
            return res.status(404).json({
                message: "Review not found"
            });
        }
        if (review.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({
                message: "You are not authorized to delete this review"
            });
        }
        await Review.findByIdAndDelete(req.params.id);
        res.status(200).json({
            message: "Review deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete review",
            error: error.message
        });
    }
};

module.exports = { createReview, getProductReviews, deleteReview };
