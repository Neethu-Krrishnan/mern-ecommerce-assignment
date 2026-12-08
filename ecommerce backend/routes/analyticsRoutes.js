
const express = require("express");
const router = express.Router();

const { getAnalytics } = require("../controllers/analyticsController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Get analytics (Admin only)
router.get("/", protect, adminOnly, getAnalytics);

module.exports = router;
