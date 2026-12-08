
import "./ProductDetails.css";
import ReviewSection from "./home/ReviewSection";

function ProductDetails(props) {
  const product = props.product;

  const storageKey = `glowcartReviews_${product.name}`;

  const savedReviews = JSON.parse(
    localStorage.getItem(storageKey) || "[]"
  );

  const averageRating =
    savedReviews.length > 0
      ? (
          savedReviews.reduce(
            (total, review) => total + review.rating,
            0
          ) / savedReviews.length
        ).toFixed(1)
      : product.rating;

  return (
    <div className="product-details">

      <button
        className="back-button"
        onClick={props.onBack}
      >
        ← Back to Products
      </button>

      <div className="details-container">

        <div className="details-image">
          <span className="details-image-tag">
            ZEYA BEAUTY
          </span>

          <img
            src={product.image}
            alt={product.name}
          />
        </div>

        <div className="details-info">

          <p className="details-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          <div className="details-rating">
            <span>★ {averageRating}/5</span>

            <span className="review-count">
              {savedReviews.length > 0
                ? `(${savedReviews.length} reviews)`
                : "(No customer reviews yet)"}
            </span>
          </div>

          <div className="details-price">
            <span className="current-detail-price">
              ₹{product.price}
            </span>

            <span className="details-original-price">
              ₹{product.originalPrice}
            </span>

            <span className="details-discount">
              {product.discount}% OFF
            </span>
          </div>

          <div className="details-divider"></div>

          <p className="details-description">
            Discover this beauty essential from our{" "}
            {product.category} collection.
            Add a little luxury to your everyday beauty routine
            with ZEYA.
          </p>

          <div className="details-benefits">
            <p>♡ Carefully selected beauty essentials</p>
            <p>♡ Discover your everyday beauty favourites</p>
            <p>♡ Shop your favourite collection at ZEYA</p>
          </div>

          <button
            className="details-cart-button"
            onClick={() => props.onAddToCart(product.name)}
          >
            🛒 Add to Cart
          </button>

          <p className="details-footer-text">
            Beauty begins with you. ♡
          </p>

        </div>
      </div>

      <ReviewSection
        key={product.name}
        productName={product.name}
        onReviewSubmitted={props.onReviewSubmitted}
        orders={props.orders}
      />

    </div>
  );
}

export default ProductDetails;
