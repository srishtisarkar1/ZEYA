
import { useState } from "react";
import "./Login.css";
import API from "../services/api";

function Login(props) {
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!isLogin && !name) {
      setError("Please enter your name.");
      return;
    }

    try {
      setLoading(true);

      let response;

      if (isLogin) {
        response = await API.post("/auth/login", {
          email,
          password
        });
      } else {
        response = await API.post("/auth/register", {
          name,
          email,
          password
        });
      }

      localStorage.setItem("token", response.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert(
        isLogin
          ? "Login successful!"
          : "Registration successful!"
      );

      props.onBack();

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-brand">
          <h1>ZEYA<span>.</span></h1>
          <p className="auth-brand-tagline">
            BEAUTY BEGINS WITH YOU
          </p>
        </div>

        <div className="auth-heading">
          <h2>
            {isLogin
              ? "Welcome Back!"
              : "Create Your Account"}
          </h2>

          <p>
            {isLogin
              ? "Login to continue your beauty journey."
              : "Join ZEYA and discover your beauty favourites."}
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          {!isLogin && (
            <div className="auth-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="auth-field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="auth-error">{error}</p>
          )}

          <button
            className="auth-submit-button"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isLogin
              ? "Login to ZEYA →"
              : "Create Account →"}
          </button>

        </form>

        <div className="auth-switch">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <span
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
          >
            {isLogin ? " Sign Up" : " Login"}
          </span>
        </div>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <button
          className="auth-back-button"
          onClick={props.onBack}
        >
          ← Back to Shopping
        </button>

        <p className="auth-footer">
          Made with ♡ for beauty lovers
        </p>

      </div>

    </div>
  );
}

export default Login;

