
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>ZEYA<span>.</span></h2>

          <p className="footer-tagline">
            Beauty begins with you.
          </p>

          <p>
            Discover beauty essentials that help you
            express yourself and feel confident every day.
          </p>
        </div>

        <div className="footer-column">
          <h3>SHOP</h3>
          <p>Makeup</p>
          <p>Skincare</p>
          <p>Haircare</p>
          <p>Fragrance</p>
        </div>

        <div className="footer-column">
          <h3>EXPLORE</h3>
          <a href="/">Home</a>
          <p>New Arrivals</p>
          <p>Best Sellers</p>
          <p>Special Offers</p>
        </div>

        <div className="footer-column">
          <h3>CONNECT</h3>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>Pinterest</p>
          <p>Customer Support</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} ZEYA. All rights reserved.
        </p>

        <p>Made with ♡ for beauty lovers</p>
      </div>

    </footer>
  );
}

export default Footer;
