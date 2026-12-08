
const Order = require("../models/order");

// Create Order

// Create Order
const createOrder = async (req, res) => {
    try {
        console.log("Order Request Body:", req.body);

        const order = await Order.create({
            user: req.user.id,
            products: req.body.products,
            totalAmount: req.body.totalAmount
        });

        res.status(201).json({
            message: "Order placed successfully",
            order
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get All Orders
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email");

        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get User Orders
const getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        });

        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Order Status
const updateOrderStatus = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json({
            message: "Order status updated",
            order
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

module.exports = {
    createOrder,
    getOrders,
    getUserOrders,
    updateOrderStatus
};
