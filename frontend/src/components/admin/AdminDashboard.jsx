
import { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard(props) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyProduct = {
    name: "",
    category: "Makeup",
    price: "",
    originalPrice: "",
    discount: "",
    image: "",
    stock: ""
  };

  const [product, setProduct] = useState(emptyProduct);

  function handleChange(e) {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  }

  function handleAddClick() {
    setProduct(emptyProduct);
    setEditingId(null);
    setShowForm(true);
  }

  function handleEditClick(item) {
    setProduct({
      name: item.name,
      category: item.category,
      price: item.price,
      originalPrice: item.originalPrice,
      discount: item.discount,
      image: item.image,
      stock: item.stock
    });

    setEditingId(item._id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function handleCancel() {
    setShowForm(false);
    setEditingId(null);
    setProduct(emptyProduct);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const updatedProduct = {
      ...product,
      price: Number(product.price),
      originalPrice: Number(product.originalPrice),
      discount: Number(product.discount),
      stock: Number(product.stock)
    };

    let success;

    if (editingId) {
      success = await props.onUpdateProduct(
        editingId,
        updatedProduct
      );
    } else {
      success = await props.onAddProduct(updatedProduct);
    }

    if (!success) return;

    setProduct(emptyProduct);
    setEditingId(null);
    setShowForm(false);
  }

  return (
    <div className="admin-dashboard">

      <div className="admin-header">
        <div>
          <p>ZEYA ADMIN PANEL</p>
          <h1>Dashboard</h1>
          <span>Manage your beauty store</span>
        </div>

        <button onClick={props.onBack}>
          Back to Store
        </button>
      </div>


      {/* DASHBOARD STATISTICS */}
      <div className="admin-stats">

        <div className="admin-stat-card">
          <span>Total Products</span>
          <h2>{props.products.length}</h2>
        </div>

        <div className="admin-stat-card">
          <span>Total Categories</span>
          <h2>4</h2>
        </div>

        <div className="admin-stat-card">
          <span>Total Orders</span>
          <h2>{props.orders.length}</h2>
        </div>

      </div>


      {/* PRODUCT MANAGEMENT */}
      <div className="admin-products-section">

        <div className="admin-section-heading">
          <h2>Manage Products</h2>

          <button onClick={handleAddClick}>
            + Add Product
          </button>
        </div>

        {showForm && (
          <form
            className="admin-product-form"
            onSubmit={handleSubmit}
          >
            <h2>
              {editingId ? "Edit Product" : "Add New Product"}
            </h2>

            <input
              name="name"
              placeholder="Product Name"
              value={product.name}
              onChange={handleChange}
              required
            />

            <select
              name="category"
              value={product.category}
              onChange={handleChange}
            >
              <option>Makeup</option>
              <option>Skincare</option>
              <option>Haircare</option>
              <option>Fragrance</option>
            </select>

            <input
              name="price"
              type="number"
              placeholder="Selling Price"
              value={product.price}
              onChange={handleChange}
              min="1"
              required
            />

            <input
              name="originalPrice"
              type="number"
              placeholder="Original Price"
              value={product.originalPrice}
              onChange={handleChange}
              min="1"
              required
            />

            <input
              name="discount"
              type="number"
              placeholder="Discount Percentage"
              value={product.discount}
              onChange={handleChange}
              min="0"
              max="100"
              required
            />

            <input
              name="image"
              type="url"
              placeholder="Product Image URL"
              value={product.image}
              onChange={handleChange}
              required
            />

            <input
              name="stock"
              type="number"
              placeholder="Available Stock"
              value={product.stock}
              onChange={handleChange}
              min="0"
              required
            />

            <button type="submit">
              {editingId ? "Update Product" : "Save Product"}
            </button>

            <button
              type="button"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </form>
        )}

        <div className="admin-products-list">
          {props.products.map((item) => (
            <div className="admin-product-row" key={item._id}>

              <img src={item.image} alt={item.name} />

              <div className="admin-product-info">
                <h3>{item.name}</h3>
                <p>{item.category}</p>
              </div>

              <strong>₹{item.price}</strong>

              <span>Stock: {item.stock}</span>

              <div className="admin-product-actions">
                <button onClick={() => handleEditClick(item)}>
                  Edit
                </button>

                <button
                  className="admin-delete-button"
                  onClick={() => props.onDeleteProduct(item._id)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>


      {/* ORDER MANAGEMENT */}
      <div className="admin-products-section admin-orders-section">

        <div className="admin-section-heading">
          <h2>Manage Customer Orders</h2>

          <span>
            {props.orders.length} orders
          </span>
        </div>

        {props.orders.length === 0 ? (
          <p className="admin-empty-orders">
            No customer orders found.
          </p>
        ) : (
          <div className="admin-orders-list">

            {props.orders.map((order) => {
              const address = order.shippingAddress || {};
              const customer = order.user || {};

              const canCancel = [
                "Placed",
                "Processing"
              ].includes(order.orderStatus);

              return (
                <div
                  className="admin-order-card"
                  key={order._id}
                >

                  <div className="admin-order-heading">
                    <div>
                      <h3>Order #{order._id}</h3>

                      <p>
                        Placed on:{" "}
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <span className={`admin-order-status ${
                      order.orderStatus?.toLowerCase()
                    }`}>
                      {order.orderStatus}
                    </span>
                  </div>


                  {/* CUSTOMER DETAILS */}
                  <div className="admin-order-customer">
                    <h4>Customer Details</h4>

                    <p>
                      <strong>Name:</strong>{" "}
                      {customer.name || address.fullName || "Not available"}
                    </p>

                    <p>
                      <strong>Email:</strong>{" "}
                      {customer.email || "Not available"}
                    </p>

                    <p>
                      <strong>Phone:</strong>{" "}
                      {address.phone || "Not available"}
                    </p>

                    <p>
                      <strong>Shipping Address:</strong>{" "}
                      {[
                        address.address,
                        address.city,
                        address.state,
                        address.pincode
                      ].filter(Boolean).join(", ") || "Not available"}
                    </p>
                  </div>


                  {/* ORDERED PRODUCTS */}
                  <div className="admin-order-products">
                    <h4>Ordered Products</h4>

                    {order.products.map((item, index) => {
                      const orderedProduct = item.product || {};

                      return (
                        <div
                          className="admin-order-product"
                          key={orderedProduct._id || index}
                        >

                          {orderedProduct.image && (
                            <img
                              src={orderedProduct.image}
                              alt={orderedProduct.name || "Product"}
                            />
                          )}

                          <div>
                            <strong>
                              {orderedProduct.name || "Product unavailable"}
                            </strong>

                            <p>
                              Quantity: {item.quantity}
                            </p>

                            <p>
                              Price: ₹{item.price} each
                            </p>
                          </div>

                          <strong>
                            ₹{item.price * item.quantity}
                          </strong>

                        </div>
                      );
                    })}
                  </div>


                  {/* PAYMENT AND TOTAL */}
                  <div className="admin-order-summary">

                    <p>
                      <strong>Payment Method:</strong>{" "}
                      {order.paymentMethod || "COD"}
                    </p>

                    <p>
                      <strong>Payment Status:</strong>{" "}
                      {order.paymentStatus || "Pending"}
                    </p>

                    <h3>
                      Total: ₹{order.totalPrice}
                    </h3>

                  </div>


                  {/* ORDER STATUS AND ACTIONS */}
                  <div className="admin-order-actions">

                    <div>
                      <label>Update Order Status</label>

                      <select
                        value={order.orderStatus}
                        disabled={[
                          "Cancelled",
                          "Delivered"
                        ].includes(order.orderStatus)}
                        onChange={(e) =>
                          props.onUpdateOrderStatus(
                            order._id,
                            e.target.value
                          )
                        }
                      >
                        <option value="Placed">Placed</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        
                      </select>
                    </div>

                    <button
                      className="admin-delete-button"
                      disabled={!canCancel}
                      onClick={() =>
                        props.onCancelOrder(order._id)
                      }
                    >
                      Cancel Order
                    </button>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>

    </div>
  );
}

export default AdminDashboard;


