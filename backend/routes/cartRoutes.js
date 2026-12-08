
const express = require("express");
const router = express.Router();

const Cart = require("../models/Cart");
const Product = require("../models/Product");
const protect = require("../middleware/authMiddleware");

// ADD PRODUCT TO CART
router.post("/add", protect, async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        let cart = await Cart.findOne({ user: req.userId });

        if (!cart) {
            cart = new Cart({
                user: req.userId,
                items: []
            });
        }

        const existingItem = cart.items.find(
            item => item.product.toString() === productId
        );

        const amount = Number(quantity) || 1;

        if (!Number.isInteger(amount) || amount < 1) {
            return res.status(400).json({
                message: "Quantity must be a positive integer"
            });
        }

        if (existingItem) {
            existingItem.quantity += amount;
        } else {
            cart.items.push({
                product: productId,
                quantity: amount
            });
        }

        await cart.save();

        res.status(200).json({
            message: "Product added to cart",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET USER CART WITH TOTAL PRICE
router.get("/", protect, async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.userId })
            .populate("items.product");

        if (!cart) {
            return res.status(200).json({
                message: "Cart is empty",
                items: [],
                totalPrice: 0
            });
        }

        let totalPrice = 0;

        cart.items.forEach(item => {
            totalPrice += item.product.price * item.quantity;
        });

        res.status(200).json({
            cart,
            totalPrice
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// UPDATE CART QUANTITY
router.put("/update", protect, async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        const amount = Number(quantity);

        if (!Number.isInteger(amount) || amount < 1) {
            return res.status(400).json({
                message: "Quantity must be a positive integer"
            });
        }

        if (!productId) {
            return res.status(400).json({
                message: "Product ID is required"
            });
        }

        const cart = await Cart.findOneAndUpdate(
            {
                user: req.userId,
                "items.product": productId
            },
            {
                $set: {
                    "items.$.quantity": amount
                }
            },
            {
                new: true
            }
        ).populate("items.product");

        if (!cart) {
            return res.status(404).json({
                message: "Cart or product not found"
            });
        }

        res.status(200).json({
            message: "Cart quantity updated successfully",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// REMOVE PRODUCT FROM CART
router.delete("/remove/:productId", protect, async (req, res) => {
    try {
        const { productId } = req.params;

        const cart = await Cart.findOne({ user: req.userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const initialLength = cart.items.length;

        cart.items = cart.items.filter(
            item => item.product.toString() !== productId
        );

        if (cart.items.length === initialLength) {
            return res.status(404).json({
                message: "Product not found in cart"
            });
        }

        await cart.save();

        res.status(200).json({
            message: "Product removed from cart",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


module.exports = router;
