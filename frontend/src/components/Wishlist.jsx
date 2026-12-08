
import "./Wishlist.css";

function Wishlist(props) {
  const wishlistItems = props.wishlistItems;

  return (
    <div className="wishlist-page">

      <button
        className="wishlist-back-button"
        onClick={props.onBack}
      >
        ← Continue Shopping
      </button>

      <div className="wishlist-heading">
        <p className="wishlist-tagline">YOUR PERSONAL COLLECTION</p>
        <h1>My Wishlist <span>♡</span></h1>
        <p>All your beauty favourites, saved in one place.</p>
      </div>

      {wishlistItems.length === 0 ? (

        <div className="empty-wishlist">
          <div className="empty-wishlist-icon">♡</div>
          <h2>Your wishlist is looking a little empty!</h2>
          <p>
            Save the products you love and find them here whenever
            you're ready to shop.
          </p>
          <button onClick={props.onBack}>
            Discover Products →
          </button>
        </div>

      ) : (

        <>
          <p className="wishlist-count">
            {wishlistItems.length} {wishlistItems.length === 1
              ? "product"
              : "products"} saved
          </p>

          <div className="wishlist-container">

            {wishlistItems.map((product) => (

              <div className="wishlist-card" key={product.name}>

                <div className="wishlist-image-container">
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                  <span className="wishlist-heart">♥</span>
                </div>

                <div className="wishlist-product-info">
                  <p className="wishlist-category">
                    {product.category}
                  </p>

                  <h3>{product.name}</h3>

                  <h4>₹{product.price}</h4>

                  <button
                    className="wishlist-add-button"
                    onClick={() => props.onAddToCart(product.name)}
                  >
                    🛒 Add to Cart
                  </button>

                  <button
                    className="wishlist-remove-button"
                    onClick={() => props.onRemove(product.name)}
                  >
                    Remove from Wishlist
                  </button>
                </div>

              </div>

            ))}

          </div>
        </>

      )}

    </div>
  );
}

export default Wishlist;
