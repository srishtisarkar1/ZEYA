
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");


// PLACE ORDER
router.post("/place", protect, async (req, res) => {
    try {
        const { shippingAddress, paymentMethod } = req.body;

        const cart = await Cart.findOne({
            user: req.userId
        }).populate("items.product");

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Cart is empty"
            });
        }

        if (
            !shippingAddress ||
            !shippingAddress.fullName ||
            !shippingAddress.phone ||
            !shippingAddress.address ||
            !shippingAddress.city ||
            !shippingAddress.state ||
            !shippingAddress.pincode
        ) {
            return res.status(400).json({
                message: "Complete shipping address is required"
            });
        }

        // CHECK PRODUCT STOCK
        for (const item of cart.items) {
            if (!item.product) {
                return res.status(404).json({
                    message: "A product in your cart no longer exists"
                });
            }

            if (item.quantity > item.product.stock) {
                return res.status(400).json({
                    message: `Insufficient stock for ${item.product.name}`
                });
            }
        }

        const orderProducts = cart.items.map(item => ({
            product: item.product._id,
            quantity: item.quantity,
            price: item.product.price
        }));

        let totalPrice = 0;

        orderProducts.forEach(item => {
            totalPrice += item.price * item.quantity;
        });

        // REDUCE PRODUCT STOCK
        for (const item of cart.items) {
            await Product.findByIdAndUpdate(
                item.product._id,
                {
                    $inc: {
                        stock: -item.quantity
                    }
                }
            );
        }

        const order = new Order({
            user: req.userId,
            products: orderProducts,
            totalPrice,
            shippingAddress,
            paymentMethod: paymentMethod || "COD"
        });

        await order.save();

        await Cart.findOneAndUpdate(
            { user: req.userId },
            { $set: { items: [] } }
        );

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET USER ORDER HISTORY
router.get("/myorders", protect, async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.userId
        })
        .populate("products.product")
        .sort({ createdAt: -1 });

        res.status(200).json({
            count: orders.length,
            orders
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// ADMIN: GET ALL CUSTOMER ORDERS
router.get("/admin/all", protect, admin, async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("products.product", "name image category")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: orders.length,
            orders
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// ADMIN: UPDATE ORDER STATUS
router.put("/admin/status/:id", protect, admin, async (req, res) => {
    try {
        const { orderStatus } = req.body;

        const allowedStatuses = [
            "Processing",
            "Shipped",
            "Delivered"
        ];

        if (!allowedStatuses.includes(orderStatus)) {
            return res.status(400).json({
                message: "Invalid order status"
            });
        }

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (order.orderStatus === "Cancelled") {
            return res.status(400).json({
                message: "Cancelled orders cannot be updated"
            });
        }

        if (order.orderStatus === "Delivered") {
            return res.status(400).json({
                message: "Delivered orders cannot be updated"
            });
        }

        order.orderStatus = orderStatus;

        await order.save();

        res.status(200).json({
            message: "Order status updated successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// RESTORE STOCK AND CANCEL ORDER
async function cancelOrderAndRestoreStock(order) {
    if (
        order.orderStatus === "Cancelled" ||
        order.orderStatus === "Shipped" ||
        order.orderStatus === "Delivered"
    ) {
        return false;
    }

    // RESTORE EACH PRODUCT'S STOCK
    for (const item of order.products) {
        await Product.findByIdAndUpdate(
            item.product,
            {
                $inc: {
                    stock: item.quantity
                }
            }
        );
    }

    order.orderStatus = "Cancelled";

    await order.save();

    return true;
}


// CUSTOMER: CANCEL OWN ORDER
router.put("/cancel/:id", protect, async (req, res) => {
    try {
        const order = await Order.findOne({
            _id: req.params.id,
            user: req.userId
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        const cancelled = await cancelOrderAndRestoreStock(order);

        if (!cancelled) {
            return res.status(400).json({
                message: "This order cannot be cancelled"
            });
        }

        res.status(200).json({
            message: "Order cancelled and stock restored successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// ADMIN: CANCEL ANY ELIGIBLE ORDER
router.put("/admin/cancel/:id", protect, admin, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        const cancelled = await cancelOrderAndRestoreStock(order);

        if (!cancelled) {
            return res.status(400).json({
                message: "This order cannot be cancelled"
            });
        }

        res.status(200).json({
            message: "Order cancelled and stock restored successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET SINGLE ORDER DETAILS
router.get("/:id", protect, async (req, res) => {
    try {
        const order = await Order.findOne({
            _id: req.params.id,
            user: req.userId
        }).populate("products.product");

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json(order);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


module.exports = router;

