
import { useState, useEffect } from "react";
import "./App.css";

import API from "./services/api";

import AnnouncementBar from "./components/layout/AnnouncementBar";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CategorySection from "./components/home/CategorySection";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import Login from "./components/Login";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/OrderSuccess";
import OrderHistory from "./components/OrderHistory";
import Profile from "./components/Profile";
import ReviewSection from "./components/home/ReviewSection";
import Footer from "./components/Footer";
import AdminDashboard from "./components/admin/AdminDashboard";

function App() {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productError, setProductError] = useState("");

  // Cart state
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);

  // Wishlist state
  const [wishlistItems, setWishlistItems] = useState([]);

  // Refresh data after login
  const [authVersion, setAuthVersion] = useState(0);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);

  const [showLogin, setShowLogin] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);

  const [orderId, setOrderId] = useState("");
  const [orderItems, setOrderItems] = useState([]);
  const [orderTotal, setOrderTotal] = useState(0);

  const [orders, setOrders] = useState([]);
  const [adminOrders, setAdminOrders] = useState([]);

  const [showOrderHistory, setShowOrderHistory] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [reviewsVersion, setReviewsVersion] = useState(0);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);


  // AUTHORIZATION HEADER
  function getAuthConfig() {
    const token = localStorage.getItem("token");

    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
  }


  // FETCH PRODUCTS
  async function fetchProducts() {
    try {
      const response = await API.get("/products?limit=200");

      setProducts(response.data.products || []);
      setProductError("");

    } catch (error) {
      setProductError(
        error.response?.data?.message ||
        "Unable to load products. Please try again."
      );
    } finally {
      setLoadingProducts(false);
    }
  }


  useEffect(() => {
    fetchProducts();
  }, []);


  // FETCH USER'S CART
  async function fetchCart() {
    const token = localStorage.getItem("token");

    if (!token) {
      setCartItems([]);
      setCartCount(0);
      return;
    }

    try {
      const response = await API.get("/cart", getAuthConfig());

      const items = (response.data.cart?.items || []).map((item) => ({
        ...item.product,
        quantity: item.quantity
      }));

      setCartItems(items);

      const count = items.reduce(
        (total, item) => total + item.quantity,
        0
      );

      setCartCount(count);

    } catch (error) {
      console.log(
        "Unable to fetch cart:",
        error.response?.data?.message || error.message
      );
    }
  }


  // FETCH USER'S WISHLIST
  async function fetchWishlist() {
    const token = localStorage.getItem("token");

    if (!token) {
      setWishlistItems([]);
      return;
    }

    try {
      const response = await API.get(
        "/wishlist",
        getAuthConfig()
      );

      setWishlistItems(response.data.products || []);

    } catch (error) {
      console.log(
        "Unable to fetch wishlist:",
        error.response?.data?.message || error.message
      );
    }
  }


  // CONVERT BACKEND ORDER INTO FRONTEND FORMAT
  function formatOrder(order) {
    return {
      orderId: order._id,

      items: order.products.map((item) => ({
        ...(typeof item.product === "object" && item.product
          ? item.product
          : {}),

        _id: typeof item.product === "object" && item.product
          ? item.product._id
          : item.product,

        quantity: item.quantity,
        price: item.price
      })),

      total: order.totalPrice,
      date: new Date(order.createdAt).toLocaleDateString(),
      status: order.orderStatus,
      paymentMethod: order.paymentMethod,
      shippingAddress: order.shippingAddress
    };
  }


  // FETCH USER'S ORDER HISTORY
  async function fetchOrders() {
    const token = localStorage.getItem("token");

    if (!token) {
      setOrders([]);
      return;
    }

    try {
      const response = await API.get(
        "/orders/myorders",
        getAuthConfig()
      );

      const formattedOrders = (response.data.orders || []).map(
        formatOrder
      );

      setOrders(formattedOrders);

    } catch (error) {
      console.log(
        "Unable to fetch orders:",
        error.response?.data?.message || error.message
      );
    }
  }


  // FETCH ALL ORDERS FOR ADMIN
  async function fetchAdminOrders() {
    try {
      const response = await API.get(
        "/orders/admin/all",
        getAuthConfig()
      );

      setAdminOrders(response.data.orders || []);

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to load customer orders."
      );
    }
  }


  // FETCH USER DATA AFTER LOGIN
  useEffect(() => {
    fetchCart();
    fetchWishlist();
    fetchOrders();
  }, [authVersion]);


  // NOTIFY APP WHEN REVIEW IS SUBMITTED
  function handleReviewSubmitted() {
    setReviewsVersion((previousVersion) => previousVersion + 1);
  }


  // ADD PRODUCT TO CART
  async function handleAddToCart(productName) {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login before adding products to cart.");
      setShowLogin(true);
      return;
    }

    const selectedItem = products.find(
      (product) => product.name === productName
    );

    if (!selectedItem) return;

    try {
      await API.post(
        "/cart/add",
        {
          productId: selectedItem._id,
          quantity: 1
        },
        getAuthConfig()
      );

      await fetchCart();

      alert(productName + " added to cart!");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to add product to cart."
      );
    }
  }


  // INCREASE CART QUANTITY
  async function handleIncrease(productName) {
    const item = cartItems.find(
      (product) => product.name === productName
    );

    if (!item) return;

    try {
      await API.put(
        "/cart/update",
        {
          productId: item._id,
          quantity: item.quantity + 1
        },
        getAuthConfig()
      );

      await fetchCart();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to update quantity."
      );
    }
  }


  // DECREASE CART QUANTITY
  async function handleDecrease(productName) {
    const item = cartItems.find(
      (product) => product.name === productName
    );

    if (!item) return;

    try {
      if (item.quantity === 1) {
        await API.delete(
          `/cart/remove/${item._id}`,
          getAuthConfig()
        );
      } else {
        await API.put(
          "/cart/update",
          {
            productId: item._id,
            quantity: item.quantity - 1
          },
          getAuthConfig()
        );
      }

      await fetchCart();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to update quantity."
      );
    }
  }


  // REMOVE PRODUCT FROM CART
  async function handleRemove(productName) {
    const item = cartItems.find(
      (product) => product.name === productName
    );

    if (!item) return;

    try {
      await API.delete(
        `/cart/remove/${item._id}`,
        getAuthConfig()
      );

      await fetchCart();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to remove product."
      );
    }
  }


  // ADD OR REMOVE PRODUCT FROM WISHLIST
  async function handleToggleWishlist(product) {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login before using wishlist.");
      setShowLogin(true);
      return;
    }

    const alreadyExists = wishlistItems.some(
      (item) => item._id === product._id
    );

    try {
      if (alreadyExists) {
        await API.delete(
          `/wishlist/remove/${product._id}`,
          getAuthConfig()
        );
      } else {
        await API.post(
          "/wishlist/add",
          {
            productId: product._id
          },
          getAuthConfig()
        );
      }

      await fetchWishlist();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to update wishlist."
      );
    }
  }


  // REMOVE PRODUCT FROM WISHLIST
  async function handleRemoveWishlist(productName) {
    const item = wishlistItems.find(
      (product) => product.name === productName
    );

    if (!item) return;

    try {
      await API.delete(
        `/wishlist/remove/${item._id}`,
        getAuthConfig()
      );

      await fetchWishlist();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to remove product from wishlist."
      );
    }
  }


  // PLACE ORDER
  async function handlePlaceOrder(shippingAddress, paymentMethod) {
    if (!localStorage.getItem("token")) {
      alert("Please login before placing an order.");
      setShowCheckout(false);
      setShowLogin(true);
      return;
    }

    try {
      const response = await API.post(
        "/orders/place",
        {
          shippingAddress,
          paymentMethod
        },
        getAuthConfig()
      );

      const savedOrder = response.data.order;

      setOrderId(savedOrder._id);

      const savedItems = cartItems.map((item) => ({
        ...item,
        quantity: item.quantity
      }));

      setOrderItems(savedItems);
      setOrderTotal(savedOrder.totalPrice);

      await fetchOrders();
      await fetchCart();
      await fetchProducts();

      setShowCheckout(false);
      setShowCart(false);
      setShowOrderSuccess(true);

      alert("Your order has been placed successfully!");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to place your order. Please try again."
      );
    }
  }


  // CUSTOMER: CANCEL ORDER
  async function handleCancelOrder(orderId) {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    try {
      await API.put(
        `/orders/cancel/${orderId}`,
        {},
        getAuthConfig()
      );

      alert("Order cancelled successfully!");

      await fetchOrders();
      await fetchProducts();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to cancel order."
      );
    }
  }


  // ADMIN: UPDATE ORDER STATUS
  async function handleUpdateOrderStatus(orderId, orderStatus) {
    try {
      await API.put(
        `/orders/admin/status/${orderId}`,
        {
          orderStatus
        },
        getAuthConfig()
      );

      alert("Order status updated successfully!");

      await fetchAdminOrders();
      await fetchOrders();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to update order status."
      );

      await fetchAdminOrders();
    }
  }


  // ADMIN: CANCEL ORDER
  async function handleAdminCancelOrder(orderId) {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this customer order?"
    );

    if (!confirmCancel) return;

    try {
      await API.put(
        `/orders/admin/cancel/${orderId}`,
        {},
        getAuthConfig()
      );

      alert("Order cancelled and product stock restored!");

      await fetchAdminOrders();
      await fetchProducts();
      await fetchOrders();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to cancel this order."
      );
    }
  }


  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });


  // SORT PRODUCTS
  const sortedProducts = [...filteredProducts];

  if (sortOption === "lowToHigh") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === "highToLow") {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sortOption === "rating") {
    sortedProducts.sort((a, b) => b.rating - a.rating);
  }


  // ADMIN: ADD PRODUCT
  async function handleAddProduct(newProduct) {
    try {
      await API.post(
        "/products",
        newProduct,
        getAuthConfig()
      );

      await fetchProducts();

      alert("Product added successfully!");

      return true;

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to add product."
      );

      return false;
    }
  }


  // ADMIN: EDIT PRODUCT
  async function handleEditProduct(productId, updatedProduct) {
    try {
      await API.put(
        `/products/${productId}`,
        updatedProduct,
        getAuthConfig()
      );

      await fetchProducts();

      alert("Product updated successfully!");

      return true;

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to update product."
      );

      return false;
    }
  }


  // ADMIN: DELETE PRODUCT
  async function handleDeleteProduct(productId) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(
        `/products/${productId}`,
        getAuthConfig()
      );

      await fetchProducts();

      alert("Product deleted successfully!");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to delete product."
      );
    }
  }


  return (
    <div className="app">

      <AnnouncementBar />

      <Navbar
        cartCount={cartCount}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}

        onCartClick={() => {
          setShowCart(true);
          setShowCheckout(false);
          setShowLogin(false);
          setShowWishlist(false);
          setSelectedProduct(null);
        }}

        onWishlistClick={() => {
          setShowWishlist(true);
          setShowCart(false);
          setSelectedProduct(null);
        }}

        onLoginClick={() => {
          setShowLogin(true);
          setShowCheckout(false);
          setShowCart(false);
          setShowWishlist(false);
          setSelectedProduct(null);
        }}

        onOrdersClick={() => {
          setShowOrderHistory(true);
          setShowLogin(false);
          setShowCheckout(false);
          setShowCart(false);
          setShowWishlist(false);
          setSelectedProduct(null);
          setShowOrderSuccess(false);
          fetchOrders();
        }}

        onProfileClick={() => {
          setShowProfile(true);
          setShowLogin(false);
          setShowOrderHistory(false);
          setShowOrderSuccess(false);
          setShowCheckout(false);
          setShowCart(false);
          setShowWishlist(false);
          setSelectedProduct(null);
        }}

        isAdmin={
          JSON.parse(localStorage.getItem("user") || "{}").isAdmin === true
        }

        onAdminClick={() => {
          setShowAdminDashboard(true);
          setShowCart(false);
          setShowWishlist(false);
          setShowLogin(false);
          setShowCheckout(false);
          setShowOrderHistory(false);
          setShowProfile(false);
          setSelectedProduct(null);

          fetchAdminOrders();
        }}
      />


      {showAdminDashboard ? (

        <AdminDashboard
          products={products}
          orders={adminOrders}

          onBack={() => setShowAdminDashboard(false)}

          onAddProduct={handleAddProduct}
          onUpdateProduct={handleEditProduct}
          onDeleteProduct={handleDeleteProduct}

          onUpdateOrderStatus={handleUpdateOrderStatus}
          onCancelOrder={handleAdminCancelOrder}
        />

      ) : showLogin ? (

        <Login
          onBack={() => {
            setShowLogin(false);
            setAuthVersion((previous) => previous + 1);
          }}
        />

      ) : showProfile ? (

        <Profile
          name={
            JSON.parse(localStorage.getItem("user") || "{}").name ||
            "Guest User"
          }

          email={
            JSON.parse(localStorage.getItem("user") || "{}").email ||
            "guest@glowcart.com"
          }

          onOrdersClick={() => {
            setShowProfile(false);
            setShowOrderHistory(true);
            fetchOrders();
          }}

          onBack={() => setShowProfile(false)}
        />

      ) : showOrderSuccess ? (

        <OrderSuccess
          orderId={orderId}
          orderItems={orderItems}
          total={orderTotal}

          onContinue={() => {
            setShowOrderSuccess(false);
            setSelectedProduct(null);
            setSelectedCategory("All");
          }}
        />

      ) : showOrderHistory ? (

        <OrderHistory
          orders={orders}
          onBack={() => setShowOrderHistory(false)}
          onCancelOrder={handleCancelOrder}
        />

      ) : showCheckout ? (

        <Checkout
          cartItems={cartItems}

          total={cartItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          )}

          onBack={() => {
            setShowCheckout(false);
            setShowCart(true);
          }}

          onPlaceOrder={handlePlaceOrder}
        />

      ) : showCart ? (

        <Cart
          cartItems={cartItems}
          onBack={() => setShowCart(false)}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}

          onCheckout={() => {
            setShowCart(false);
            setShowCheckout(true);
          }}
        />

      ) : showWishlist ? (

        <Wishlist
          wishlistItems={wishlistItems}
          onBack={() => setShowWishlist(false)}
          onAddToCart={handleAddToCart}
          onRemove={handleRemoveWishlist}
        />

      ) : selectedProduct ? (

        <ProductDetails
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onReviewSubmitted={handleReviewSubmitted}
          reviewsVersion={reviewsVersion}
          orders={orders}
        />

      ) : (

        <>

          <CategorySection
            onSelectCategory={setSelectedCategory}
          />


          <section className="hero-section">

            <div className="hero-content">

              <p className="hero-tagline">
                YOUR BEAUTY, YOUR WAY
              </p>

              <h1>
                Beauty Begins <span>Here</span>
              </h1>

              <p className="hero-description">
                Discover beauty essentials that make you feel confident,
                beautiful and uniquely you.
              </p>

              <div className="hero-buttons">

                <button
                  onClick={() => {
                    document.getElementById("products")?.scrollIntoView({
                      behavior: "smooth"
                    });
                  }}
                >
                  Shop Now
                </button>

                <button
                  className="explore-button"
                  onClick={() => setSelectedCategory("All")}
                >
                  Explore Products
                </button>

              </div>

            </div>

          </section>


          <section className="promo-banner">

            <div className="promo-content">

              <p className="promo-tag">
                ZEYA SPECIAL
              </p>

              <h2>Beauty Deals You Can't Miss!</h2>

              <h1>UP TO 30% OFF</h1>

              <p>
                Discover your favourite beauty essentials at amazing prices.
              </p>

              <button
                onClick={() => {
                  document.getElementById("products")?.scrollIntoView({
                    behavior: "smooth"
                  });
                }}
              >
                Explore Deals
              </button>

            </div>

            <div className="promo-decoration">
              💄 🌸 ✨
            </div>

          </section>


          <h2 className="section-title">
            {selectedCategory === "All"
              ? "Trending Products"
              : selectedCategory + " Products"}
          </h2>


          <div className="sort-container">

            <label>Sort By: </label>

            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="default">Recommended</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>

          </div>


          <button onClick={() => setSelectedCategory("All")}>
            All Products
          </button>


          <div className="product-container" id="products">

            {loadingProducts ? (

              <p>Loading products...</p>

            ) : productError ? (

              <p>{productError}</p>

            ) : sortedProducts.length > 0 ? (

              sortedProducts.map((product) => (
                <ProductCard
                  key={product._id || product.name}
                  name={product.name}
                  category={product.category}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  discount={product.discount}
                  rating={product.rating}
                  image={product.image}
                  product={product}
                  reviewsVersion={reviewsVersion}
                  onViewProduct={setSelectedProduct}
                  onAddToCart={handleAddToCart}

                  isWishlisted={wishlistItems.some(
                    (item) => item._id === product._id
                  )}

                  onToggleWishlist={handleToggleWishlist}
                />
              ))

            ) : (

              <p>No products available in this category yet.</p>

            )}

          </div>


          <ReviewSection />

          <Footer />

        </>

      )}

    </div>
  );
}

export default App;
