const express = require("express");
const router = express.Router();
const { toggleFavorite, getFavorites } = require("../controllers/favoriteController");
const { protect } = require("../middlewares/authMiddleware");

router.get("/", protect, getFavorites);
router.post("/:productId", protect, toggleFavorite);

module.exports = router;
