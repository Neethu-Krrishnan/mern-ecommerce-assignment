
const Product = require("../models/product");

// Get all products

// Get all products with Search, Filter and Sort
const getProducts = async (req, res) => {
    try {
        const { search, category, sort } = req.query;

        let query = {};

        // Search products by name
        if (search) {
            query.name = {
                $regex: search,
                $options: "i"
            };
        }

        // Filter products by category
        if (category) {
            query.category = category;
        }

        let productsQuery = Product.find(query);

        // Sort products by price
        if (sort === "lowToHigh") {
            productsQuery = productsQuery.sort({ price: 1 });
        } else if (sort === "highToLow") {
            productsQuery = productsQuery.sort({ price: -1 });
        }

        const products = await productsQuery;

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Get single product
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create product
const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update product
const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete product
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
