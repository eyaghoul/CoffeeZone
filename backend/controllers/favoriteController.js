const User = require("../models/userModel");

const toggleFavorite = async (req, res) => {
    try {
        const { productId } = req.params;

        // Check if already favorited
        const user = await User.findById(req.user._id);
        const favorites = user.favorites || [];
        const alreadyFavorited = favorites.some(
            (id) => id.toString() === productId
        );

        if (alreadyFavorited) {
            // Remove using atomic $pull
            await User.findByIdAndUpdate(req.user._id, {
                $pull: { favorites: productId }
            });
            return res.status(200).json({ message: "Removed from favorites" });
        } else {
            // Add using atomic $addToSet (prevents duplicates)
            await User.findByIdAndUpdate(req.user._id, {
                $addToSet: { favorites: productId }
            });
            return res.status(200).json({ message: "Added to favorites" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getFavorites = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate("favorites");
        res.status(200).json(user.favorites || []);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { toggleFavorite, getFavorites };
