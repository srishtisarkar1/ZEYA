
import "./Cart.css";

function Cart(props) {
  const cartItems = props.cartItems;

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <button
        className="cart-back-button"
        onClick={props.onBack}
      >
        ← Continue Shopping
      </button>

      <div className="cart-heading">
        <p className="cart-tagline">YOUR BEAUTY BAG</p>
        <h1>My Shopping Cart</h1>
        <p>Review your favourites before checkout.</p>
      </div>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <div className="empty-cart-icon">🛍️</div>
          <h2>Your cart is waiting!</h2>
          <p>
            Looks like you haven't added anything yet.
            Discover something beautiful at ZEYA.
          </p>
          <button onClick={props.onBack}>
            Explore Products →
          </button>
        </div>

      ) : (

        <div className="cart-layout">

          <div className="cart-items">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.name}>

                <div className="cart-product-image">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="cart-item-info">
                  <p className="cart-category">
                    {item.category}
                  </p>

                  <h3>{item.name}</h3>

                  <h4>₹{item.price}</h4>

                  <div className="quantity-controls">

                    <button
                      onClick={() => props.onDecrease(item.name)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => props.onIncrease(item.name)}
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-button"
                    onClick={() => props.onRemove(item.name)}
                  >
                    Remove item
                  </button>
                </div>

                <div className="cart-item-total">
                  <p>Subtotal</p>
                  <h3>
                    ₹{item.price * item.quantity}
                  </h3>
                </div>

              </div>

            ))}

          </div>

          <div className="cart-summary">

            <p className="summary-tagline">YOUR ORDER</p>

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span className="free-delivery">FREE</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total Amount</span>
              <h3>₹{totalPrice}</h3>
            </div>

            <button
              className="checkout-button"
              onClick={props.onCheckout}
            >
              Proceed to Checkout →
            </button>

            <p className="cart-security">
              ♡ Thank you for shopping with ZEYA
            </p>

          </div>

        </div>

      )}

    </div>
  );
}

export default Cart;

