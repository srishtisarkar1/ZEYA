
const express = require("express");
const router = express.Router();

const Review = require("../models/Review");
const Product = require("../models/Product");
const Order = require("../models/Order");

const protect = require("../middleware/authMiddleware");
const mongoose = require("mongoose");


async function updateProductRating(productId) {

    const result = await Review.aggregate([
        {
            $match: {
                product: new mongoose.Types.ObjectId(productId)
            }
        },
        {
            $group: {
                _id: "$product",
                averageRating: { $avg: "$rating" }
            }
        }
    ]);

    const averageRating = result.length > 0
        ? result[0].averageRating
        : 0;

    await Product.findByIdAndUpdate(productId, {
        rating: Number(averageRating.toFixed(1))
    });
}


// ADD A REVIEW
router.post("/add", protect, async (req, res) => {
    try {
        const { productId, rating, comment, orderId } = req.body;

        if (!productId || !orderId || !rating || !comment) {
            return res.status(400).json({
                message: "Please provide all review details"
            });
        }

        if (!Number.isInteger(Number(rating)) ||
            Number(rating) < 1 ||
            Number(rating) > 5) {
            return res.status(400).json({
                message: "Rating must be between 1 and 5"
            });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        const order = await Order.findOne({
            _id: orderId,
            user: req.userId,
            orderStatus: { $ne: "Cancelled" }
        });

        if (!order) {
            return res.status(404).json({
                message: "Valid order not found"
            });
        }

        const purchasedProduct = order.products.some(
            item => item.product.toString() === productId
        );

        if (!purchasedProduct) {
            return res.status(400).json({
                message: "You can review only purchased products"
            });
        }

        const existingReview = await Review.findOne({
            user: req.userId,
            product: productId
        });

        if (existingReview) {
            return res.status(400).json({
                message: "You have already reviewed this product"
            });
        }

        const review = new Review({
            user: req.userId,
            product: productId,
            order: orderId,
            rating: Number(rating),
            comment
        });

        await review.save();
        await updateProductRating(productId);

        res.status(201).json({
            message: "Review added successfully",
            review
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET ALL REVIEWS FOR A PRODUCT
router.get("/:productId", async (req, res) => {
    try {
        const reviews = await Review.find({
            product: req.params.productId
        })
        .populate("user", "name")
        .sort({ createdAt: -1 });

        res.status(200).json({
            count: reviews.length,
            reviews
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// EDIT A REVIEW
router.put("/:id", protect, async (req, res) => {
    try {
        const { rating, comment } = req.body;

        const review = await Review.findOne({
            _id: req.params.id,
            user: req.userId
        });

        if (!review) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        if (rating !== undefined) {
            if (!Number.isInteger(Number(rating)) ||
                Number(rating) < 1 ||
                Number(rating) > 5) {
                return res.status(400).json({
                    message: "Rating must be between 1 and 5"
                });
            }

            review.rating = Number(rating);
        }

        if (comment !== undefined) {
            review.comment = comment;
        }

        await review.save();
        await updateProductRating(review.product);

        res.status(200).json({
            message: "Review updated successfully",
            review
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


 // DELETE A REVIEW
router.delete("/:id", protect, async (req, res) => {
    try {
        const review = await Review.findOneAndDelete({
            _id: req.params.id,
            user: req.userId
        });

        if (!review) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        await updateProductRating(review.product);

        res.status(200).json({
            message: "Review deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
