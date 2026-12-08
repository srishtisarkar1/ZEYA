
import "./Checkout.css";

function Checkout(props) {

  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    const shippingAddress = {
      fullName: formData.get("fullName"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      city: formData.get("city"),
      state: formData.get("state"),
      pincode: formData.get("pincode")
    };

    const paymentMethod = formData.get("payment");

    props.onPlaceOrder(shippingAddress, paymentMethod);
  }

  return (
    <div className="checkout-page">

      <div className="checkout-heading">
        <p className="checkout-tagline">ALMOST YOURS</p>
        <h1>Checkout</h1>
        <p>Complete your order and get your beauty favourites.</p>
      </div>

      <div className="checkout-container">

        <div className="checkout-form">

          <div className="checkout-section-heading">
            <span>01</span>
            <div>
              <h2>Delivery Address</h2>
              <p>Where should we deliver your order?</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="checkout-field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="checkout-field">
              <label>Mobile Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your mobile number"
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit mobile number"
                required
              />
            </div>

            <div className="checkout-field">
              <label>House No. / Street</label>
              <input
                type="text"
                name="address"
                placeholder="Enter your complete address"
                required
              />
            </div>

            <div className="checkout-address-grid">

              <div className="checkout-field">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  required
                />
              </div>

              <div className="checkout-field">
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  required
                />
              </div>

            </div>

            <div className="checkout-field">
              <label>PIN Code</label>
              <input
                type="text"
                name="pincode"
                placeholder="6-digit PIN code"
                pattern="[0-9]{6}"
                title="Enter a valid 6-digit PIN code"
                required
              />
            </div>

            <div className="checkout-section-heading payment-heading">
              <span>02</span>
              <div>
                <h2>Payment Method</h2>
                <p>Choose how you would like to pay.</p>
              </div>
            </div>

            <div className="payment-options">

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  defaultChecked
                />
                <div>
                  <strong>Cash on Delivery</strong>
                  <p>Pay when your order arrives.</p>
                </div>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="Online"
                />
                <div>
                  <strong>Online Payment</strong>
                  <p>Online payment option.</p>
                </div>
              </label>

            </div>

            <button
              className="place-order-button"
              type="submit"
            >
              Place Order →
            </button>

            <p className="checkout-note">
              ♡ Thank you for choosing ZEYA
            </p>

          </form>
        </div>

        <div className="checkout-summary">

          <p className="summary-tagline">YOUR PURCHASE</p>
          <h2>Order Summary</h2>

          <div className="checkout-products">

            {props.cartItems.map((item) => (
              <div className="checkout-item" key={item._id || item.name}>

                <div className="checkout-item-info">
                  <span>{item.name}</span>
                  <small>Quantity: {item.quantity}</small>
                </div>

                <strong>
                  ₹{item.price * item.quantity}
                </strong>

              </div>
            ))}

          </div>

          <div className="checkout-summary-divider"></div>

          <div className="checkout-total">
            <span>Total Amount</span>
            <h3>₹{props.total}</h3>
          </div>

          <div className="checkout-benefit">
            <span>♡</span>
            <p>Thank you for shopping with ZEYA. We hope you love your purchase!</p>
          </div>

        </div>

      </div>

      <button
        className="checkout-back"
        onClick={props.onBack}
      >
        ← Back to Cart
      </button>

    </div>
  );
}

export default Checkout;

