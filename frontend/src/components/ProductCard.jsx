
import "./ProductCard.css";

function ProductCard(props) {
  const storageKey = `glowcartReviews_${props.name}`;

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
      : props.rating;

  return (
    <div className="product-card">

      <span className="discount-badge">
        {props.discount}% OFF
      </span>

      <button
        className="wishlist-button"
        onClick={() => props.onToggleWishlist(props.product)}
        aria-label="Toggle wishlist"
      >
        {props.isWishlisted ? "❤️" : "🤍"}
      </button>

      <div
        className="product-click-area"
        onClick={() => props.onViewProduct(props.product)}
      >
        <div className="product-image-container">
          <img
            src={props.image}
            alt={props.name}
            className="product-image"
          />
        </div>

        <h3>{props.name}</h3>
      </div>

      <p className="product-category">
        {props.category}
      </p>

      <p className="product-rating">
        ★ {averageRating}/5
        {savedReviews.length > 0 &&
          ` (${savedReviews.length} reviews)`}
      </p>

      <div className="product-price">
        <span className="original-price">
          ₹{props.originalPrice}
        </span>

        <span className="current-price">
          ₹{props.price}
        </span>
      </div>

      <button
        className="add-to-cart-button"
        onClick={() => props.onAddToCart(props.name)}
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
