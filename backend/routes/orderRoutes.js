const express = require("express");
const router = express.Router();
const {createOrder,
    getOrders,
    getAllOrders,
    updateOrderStatus} = require("../controllers/orderController");
const { protect , authorize } = require("../middlewares/authMiddleware");   
router.post("/", protect, createOrder);
router.get("/my-orders", protect, getOrders);
router.get("/", protect, authorize("admin"), getAllOrders);
router.put("/:id/status", protect, authorize("admin"), updateOrderStatus);
module.exports = router;