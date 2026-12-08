
import "./OrderSuccess.css";

function OrderSuccess(props) {
  return (
    <div className="success-page">

      <div className="success-card">

        <div className="success-icon">✓</div>

        <p className="success-tagline">THANK YOU FOR CHOOSING ZEYA</p>

        <h1>Order Placed Successfully!</h1>

        <p className="success-message">
          Your beauty favourites are getting ready.
          Thank you for shopping with ZEYA!
        </p>

        <div className="success-order-id">
          <span>ORDER ID</span>
          <strong>{props.orderId}</strong>
        </div>

        <div className="success-summary">

          <h2>Order Summary</h2>

          {props.orderItems.map((item, index) => (
            <div className="success-item" key={item._id || item.name || index}>
              <span>{item.name} × {item.quantity}</span>
              <strong>
                ₹{item.price * item.quantity}
              </strong>
            </div>
          ))}

          <div className="success-divider"></div>

          <div className="success-total">
            <span>Total Amount</span>
            <strong>₹{props.total}</strong>
          </div>

        </div>

        <div className="success-thankyou">
          ♡ Beauty begins with you.
        </div>

        <button onClick={props.onContinue}>
          Continue Shopping →
        </button>

      </div>

    </div>
  );
}

export default OrderSuccess;
