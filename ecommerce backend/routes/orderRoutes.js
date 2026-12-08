
const express = require("express");
const router = express.Router();

const { protect, adminOnly } = require("../middleware/authMiddleware");

const {
    createOrder,
    getOrders,
    getUserOrders,
    updateOrderStatus
} = require("../controllers/orderController");

// Create Order - Logged in users
router.post("/", protect, createOrder);

// Get User Orders
router.get("/myorders", protect, getUserOrders);

// Get All Orders - Admin only
router.get("/", protect, adminOnly, getOrders);

// Update Order Status - Admin only
router.put("/:id", protect, adminOnly, updateOrderStatus);

module.exports = router;
