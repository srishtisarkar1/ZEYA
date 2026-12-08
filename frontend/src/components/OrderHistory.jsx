
import "./OrderHistory.css";

function OrderHistory(props) {
  return (
    <div className="order-history">

      <div className="order-history-heading">
        <p className="orders-tagline">YOUR ZEYA JOURNEY</p>
        <h1>My Orders</h1>
        <p>Keep track of all your beauty purchases.</p>
      </div>

      {props.orders.length === 0 ? (

        <div className="empty-orders">
          <div className="empty-orders-icon">♡</div>
          <h2>No Orders Yet</h2>
          <p>Your next beauty favourite is waiting for you!</p>
          <button onClick={props.onBack}>
            Explore Products →
          </button>
        </div>

      ) : (

        <div className="orders-container">

          {props.orders.map((order) => (

            <div className="order-card" key={order.orderId}>

              <div className="order-card-header">

                <div>
                  <span className="order-label">ORDER ID</span>
                  <h3>{order.orderId}</h3>
                </div>

                <span className={`order-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>

              </div>

              <div className="order-date">
                <span>Order Date</span>
                <strong>{order.date}</strong>
              </div>

              <div className="order-products">

                <h4>Products Ordered</h4>

                {order.items.map((item, index) => (

                  <div className="order-product" key={item._id || index}>
                    <span>{item.name}</span>
                    <strong>× {item.quantity}</strong>
                  </div>

                ))}

              </div>

              <div className="order-card-footer">

                <div>
                  <span>Total Amount</span>
                  <h3>₹{order.total}</h3>
                </div>

                {order.status === "Placed" && (
                  <button
                    className="cancel-order-button"
                    onClick={() => props.onCancelOrder(order.orderId)}
                  >
                    Cancel Order
                  </button>
                )}

              </div>

            </div>

          ))}

        </div>

      )}

      <button className="orders-back-button" onClick={props.onBack}>
        ← Back to Shopping
      </button>

    </div>
  );
}

export default OrderHistory;

