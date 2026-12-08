
const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

// Get Product Recommendations
const getRecommendations = (req, res) => {
    const recommendations = [];

    const filePath = path.join(
        __dirname,
        "../product_recommendations.csv"
    );

    fs.createReadStream(filePath)
        .pipe(csv({ separator: ";" }))
        .on("data", (row) => {
            recommendations.push({
                productId: row.productId,
                averageRating: Number(row["average(rating)"])
            });
        })
        .on("end", () => {
            recommendations.sort(
                (a, b) => b.averageRating - a.averageRating
            );

            res.status(200).json({
                message: "Product recommendations fetched successfully",
                recommendations
            });
        })
        .on("error", (error) => {
            res.status(500).json({
                message: error.message
            });
        });
};

module.exports = { getRecommendations };
