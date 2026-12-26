const Order = require("../models/orderModel");
const Product = require("../models/productModel");
const createOrder = async (req, res) => {
    try {
        const { products , deliveryAddress  } = req.body;
        if (!products || products.length === 0 || !deliveryAddress.trim()) {
            return res.status(400).json({
                message: "Order must contain at least one product"
            });
        }
        let totalPrice = 0;
        for (const item of products) {
            const product = await Product.findById(item.product);
            if(!product || !product.available) {
                return res.status(400).json({
                    message: `Product with ID ${item.product} is not available`
                });
            }
            if(!Number.isInteger(item.quantity) || item.quantity < 1) {
                return res.status(400).json({
                    message: `Quantity for product with ID ${item.product} must be a positive integer`
                });
            }
            totalPrice += product.price * item.quantity;
        }
        const order = await Order.create({
            user: req.user._id,
            products,
            totalPrice,
            deliveryAddress: deliveryAddress.trim()
        });
        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).populate("products.product").populate("user", "name email");
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("products.product").populate("user", "name email");
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }  
};
const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const allowedStatuses = [
            "Pending",
            "Preparing",
            "Ready",
            "Completed",
            "Cancelled"
        ];
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: `Status must be one of the following: ${allowedStatuses.join(", ")}`
            });
        }   
        const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }
        res.status(200).json({ message: "Order status updated successfully", order });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports = {
    createOrder,
    getOrders,
    getAllOrders,
    updateOrderStatus
};