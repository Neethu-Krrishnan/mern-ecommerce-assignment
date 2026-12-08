
const express = require("express");
const router = express.Router();

const {
    getUserProfile,
    updateUserProfile
} = require("../controllers/userProfile");

const { protect } = require("../middleware/authMiddleware");

// Get user profile
router.get("/", protect, getUserProfile);

// Update user profile
router.put("/", protect, updateUserProfile);

module.exports = router;
