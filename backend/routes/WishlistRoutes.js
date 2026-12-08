
const express = require("express");
const router = express.Router();

const Wishlist = require("../models/Wishlist");
const Product = require("../models/Product");
const protect = require("../middleware/authMiddleware");

// ADD PRODUCT TO WISHLIST
router.post("/add", protect, async (req, res) => {
    try {
        const { productId } = req.body;

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        let wishlist = await Wishlist.findOne({
            user: req.userId
        });

        if (!wishlist) {
            wishlist = new Wishlist({
                user: req.userId,
                products: []
            });
        }

       if (wishlist.products.some(
            id => id.toString() === productId
        )) {
            return res.status(400).json({
                message: "Product already in wishlist"
            });
        }

        wishlist.products.push(productId);

        await wishlist.save();

        res.status(200).json({
            message: "Product added to wishlist",
            wishlist
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET USER WISHLIST
router.get("/", protect, async (req, res) => {
    try {
        const wishlist = await Wishlist.findOne({
            user: req.userId
        }).populate("products");

        if (!wishlist) {
            return res.status(200).json({
                message: "Wishlist is empty",
                products: []
            });
        }

        res.status(200).json(wishlist);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// REMOVE PRODUCT FROM WISHLIST
router.delete("/remove/:productId", protect, async (req, res) => {
    try {
        const { productId } = req.params;

        const wishlist = await Wishlist.findOne({
            user: req.userId
        });

        if (!wishlist) {
            return res.status(404).json({
                message: "Wishlist not found"
            });
        }

        const initialLength = wishlist.products.length;

        wishlist.products = wishlist.products.filter(
            id => id.toString() !== productId
        );

        if (wishlist.products.length === initialLength) {
            return res.status(404).json({
                message: "Product not found in wishlist"
            });
        }

        await wishlist.save();

        res.status(200).json({
            message: "Product removed from wishlist",
            wishlist
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
