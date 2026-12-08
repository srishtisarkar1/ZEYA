
require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const imageCollections = {
    Makeup: [
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80"
    ],

    Skincare: [
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=600&q=80"
    ],

    Haircare: [
        "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80"
    ],

    Fragrance: [
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80"
    ]
};

const productNames = {
    Makeup: [
        "Velvet Matte Lipstick",
        "Rose Nude Lipstick",
        "Liquid Matte Lip Color",
        "Hydrating Lip Gloss",
        "Peach Blush Palette",
        "Rose Glow Blush",
        "Liquid Foundation",
        "Full Coverage Foundation",
        "Radiant Concealer",
        "HD Compact Powder",
        "Loose Setting Powder",
        "Golden Highlighter",
        "Champagne Glow Highlighter",
        "Nude Eyeshadow Palette",
        "Smokey Eyeshadow Palette",
        "Waterproof Mascara",
        "Volume Boost Mascara",
        "Black Liquid Eyeliner",
        "Precision Kajal",
        "Brow Defining Pencil",
        "Makeup Setting Spray",
        "Hydrating Primer",
        "Pore Minimizing Primer",
        "Makeup Brush Set",
        "Beauty Blender Sponge"
    ],

    Skincare: [
        "Vitamin C Face Serum",
        "Hyaluronic Acid Serum",
        "Niacinamide Serum",
        "Retinol Night Serum",
        "Daily Face Moisturizer",
        "Hydrating Gel Cream",
        "Aloe Vera Face Gel",
        "Gentle Face Cleanser",
        "Foaming Face Wash",
        "Vitamin C Face Wash",
        "Exfoliating Face Scrub",
        "Daily Sunscreen SPF 50",
        "Matte Sunscreen SPF 50",
        "Rose Water Toner",
        "Hydrating Face Toner",
        "Under Eye Cream",
        "Brightening Eye Serum",
        "Overnight Repair Cream",
        "Clay Face Mask",
        "Charcoal Face Mask",
        "Sheet Mask Pack",
        "Lip Sleeping Mask",
        "Cleansing Balm",
        "Micellar Cleansing Water",
        "Skin Barrier Repair Cream"
    ],

    Haircare: [
        "Argan Hair Oil",
        "Coconut Hair Oil",
        "Onion Hair Oil",
        "Anti Hair Fall Shampoo",
        "Keratin Smooth Shampoo",
        "Daily Care Shampoo",
        "Hydrating Conditioner",
        "Damage Repair Conditioner",
        "Keratin Hair Mask",
        "Deep Conditioning Hair Mask",
        "Leave In Hair Serum",
        "Frizz Control Serum",
        "Heat Protection Spray",
        "Hair Growth Scalp Serum",
        "Anti Dandruff Shampoo",
        "Clarifying Shampoo",
        "Dry Shampoo",
        "Curl Defining Cream",
        "Hair Styling Cream",
        "Hair Volumizing Mousse",
        "Hair Shine Spray",
        "Scalp Exfoliating Scrub",
        "Hair Repair Treatment",
        "Hair Detangling Spray",
        "Nourishing Hair Butter"
    ],

    Fragrance: [
        "Rose Bloom Eau de Parfum",
        "Vanilla Dream Perfume",
        "Midnight Oud Perfume",
        "Floral Mist Eau de Toilette",
        "Fresh Citrus Perfume",
        "Amber Essence Perfume",
        "Jasmine Garden Perfume",
        "Ocean Breeze Perfume",
        "White Musk Perfume",
        "Velvet Rose Perfume",
        "Luxury Oud Perfume",
        "Sweet Peony Perfume",
        "Lavender Dreams Perfume",
        "Sandalwood Essence Perfume",
        "Golden Amber Perfume",
        "Cherry Blossom Body Mist",
        "Vanilla Body Mist",
        "Coconut Body Mist",
        "Fresh Linen Body Spray",
        "Floral Fantasy Body Spray",
        "Unisex Signature Perfume",
        "Elegant Night Eau de Parfum",
        "Summer Glow Perfume",
        "Romantic Bloom Perfume",
        "Premium Gift Perfume Set"
    ]
};

const basePrices = {
    Makeup: 299,
    Skincare: 349,
    Haircare: 249,
    Fragrance: 499
};

const products = [];

for (const category of Object.keys(productNames)) {

    productNames[category].forEach((name, index) => {

        const price = basePrices[category] + index * 35;
        const discount = 15 + (index % 4) * 5;
        const originalPrice = Math.round(
            price / (1 - discount / 100)
        );

        products.push({
            name,
            category,
            price,
            originalPrice,
            discount,
            rating: Number((3.8 + (index % 12) / 10).toFixed(1)),
            image: imageCollections[category][
                index % imageCollections[category].length
            ],
            stock: 10 + (index * 3) % 50
        });

    });
}

async function seedProducts() {
    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected!");

        // Check image links before inserting products
        console.log("Checking product image links...");

        const imageUrls = [
            ...new Set(products.map(product => product.image))
        ];

        const results = await Promise.all(
            imageUrls.map(async (url) => {
                try {
                    const response = await fetch(url, {
                        method: "HEAD"
                    });

                    return {
                        url,
                        working: response.ok
                    };

                } catch (error) {
                    return {
                        url,
                        working: false
                    };
                }
            })
        );

        const brokenImages = results.filter(
            result => !result.working
        );

        if (brokenImages.length > 0) {
            console.log("Some image links could not be verified:");

            brokenImages.forEach(image => {
                console.log(image.url);
            });

            throw new Error(
                "Image verification failed. Products were not inserted."
            );
        }

        console.log("All image links verified!");

        // Insert or update products without duplicates
        for (const product of products) {

            await Product.findOneAndUpdate(
                { name: product.name },
                { $set: product },
                {
                    upsert: true,
                    new: true,
                    runValidators: true
                }
            );

        }

        console.log("100 products added/updated successfully!");

        console.log("Makeup: 25");
        console.log("Skincare: 25");
        console.log("Haircare: 25");
        console.log("Fragrance: 25");

    } catch (error) {

        console.error("Seeding error:", error.message);

    } finally {

        await mongoose.disconnect();
        console.log("MongoDB disconnected.");

    }
}

seedProducts();
