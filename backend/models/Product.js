
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    originalPrice: {
        type: Number,
        required: true
    },

    discount: {
        type: Number,
        default: 0
    },

    rating: {
        type: Number,
        default: 0
    },

    image: {
        type: String,
        required: true
    },

    stock: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
