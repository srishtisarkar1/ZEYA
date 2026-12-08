

import "./Navbar.css";

function Navbar(props) {
  return (
    <nav className="navbar">

      <h2 className="logo">ZEYA</h2>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/">Makeup</a>
        <a href="/">Skincare</a>
        <a href="/">Haircare</a>
        <a href="/">Fragrance</a>
      </div>

      <div className="search-box">
        <span>⌕</span>
        <input
          type="text"
          placeholder="Search beauty products..."
          value={props.searchTerm}
          onChange={(e) => props.onSearchChange(e.target.value)}
        />
      </div>

      <div className="nav-actions">

        <button onClick={props.onCartClick}>
          🛒 Cart ({props.cartCount})
        </button>

        <button onClick={props.onWishlistClick}>
          ♡ Wishlist
        </button>

        <button onClick={props.onOrdersClick}>
          My Orders
        </button>

        <button onClick={props.onProfileClick}>
          My Profile
        </button>

        {props.isAdmin && (
          <button onClick={props.onAdminClick}>
            Admin Dashboard
          </button>
        )}

        <button
          className="login-button"
          onClick={props.onLoginClick}
        >
          Login
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
