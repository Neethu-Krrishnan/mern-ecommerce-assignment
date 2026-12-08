
const Order = require("../models/order");
const Product = require("../models/product");
const User = require("../models/user");

// Get Dashboard Analytics
const getAnalytics = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();

        const totalProducts = await Product.countDocuments();

        const totalOrders = await Order.countDocuments();

        const revenue = await Order.aggregate([
            {
                $match: {
                    status: "Delivered"
                }
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: {
                        $sum: "$totalAmount"
                    }
                }
            }
        ]);

        res.status(200).json({
            totalUsers,
            totalProducts,
            totalOrders,
            totalRevenue: revenue[0]?.totalRevenue || 0
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { getAnalytics };
