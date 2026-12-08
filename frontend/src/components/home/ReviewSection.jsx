
import { useState, useEffect } from "react";
import "./ReviewSection.css";

function ReviewSection(props) {
  const productName = props.productName;

  const storageKey = productName
    ? `glowcartReviews_${productName}`
    : "glowcartReviews";

  const defaultReviews = [
    {
      name: "Priya Sharma",
      rating: 5,
      comment: "Amazing products! The quality is really good.",
    },
    {
      name: "Ananya Das",
      rating: 4,
      comment: "Loved the skincare collection. Great shopping experience!",
    },
    {
      name: "Riya Mehta",
      rating: 5,
      comment: "Beautiful products and excellent value for money.",
    },
  ];

  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem(storageKey);

    if (savedReviews) {
      return JSON.parse(savedReviews);
    }

    return productName ? [] : defaultReviews;
  });

  const [name, setName] = useState("");
  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");

  const hasPurchased = (props.orders || []).some((order) =>
    order.items.some((item) => item.name === productName)
  );

  useEffect(() => {
    localStorage.setItem(
      storageKey,
      JSON.stringify(reviews)
    );
  }, [reviews, storageKey]);

  function handleSubmit(e) {
    e.preventDefault();

    const newReview = {
      name: name,
      rating: Number(rating),
      comment: comment,
      verifiedPurchase: hasPurchased,
    };

    const updatedReviews = [
      newReview,
      ...reviews,
    ];

    setReviews(updatedReviews);

    localStorage.setItem(
      storageKey,
      JSON.stringify(updatedReviews)
    );

    if (props.onReviewSubmitted) {
      props.onReviewSubmitted();
    }

    setName("");
    setRating("5");
    setComment("");
  }

  return (
    <section className="reviews-section">

      <p className="reviews-tagline">
        CUSTOMER EXPERIENCES
      </p>

      <h2>
        {productName
          ? `Reviews for ${productName}`
          : "What Our Customers Say"}
      </h2>

      <p className="reviews-subtitle">
        {productName
          ? "Share your experience with this product"
          : "Real experiences from our happy customers"}
      </p>

      <div className="reviews-container">

        {reviews.length > 0 ? (
          reviews.map((review, index) => (
            <div className="review-card" key={index}>

              <div className="review-user">
                <div className="review-avatar">
                  {review.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3>{review.name}</h3>
                  <p className="review-stars">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </p>
                </div>
              </div>

              <p className="review-comment">
                "{review.comment}"
              </p>

              {review.verifiedPurchase && (
                <span className="verified-badge">
                  ✓ Verified Purchase
                </span>
              )}

            </div>
          ))
        ) : (
          <p className="no-reviews">
            Be the first to review this product!
          </p>
        )}

      </div>

      <div className="review-form-container">

        <p className="form-tagline">
          YOUR FEEDBACK MATTERS
        </p>

        <h2>Write a Review</h2>

        <p className="form-description">
          Tell us about your ZEYA experience.
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="5">5 Stars ★★★★★</option>
            <option value="4">4 Stars ★★★★</option>
            <option value="3">3 Stars ★★★</option>
            <option value="2">2 Stars ★★</option>
            <option value="1">1 Star ★</option>
          </select>

          <textarea
            placeholder="Write your experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          />

          <button type="submit">
            Submit Review →
          </button>

        </form>
      </div>

    </section>
  );
}

export default ReviewSection;
