
const express = require("express");
const router = express.Router();

const {
    getRecommendations
} = require("../controllers/recommendationController");

// Get Product Recommendations
router.get("/", getRecommendations);

module.exports = router;
