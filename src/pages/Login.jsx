import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, useLocation, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const { loginWithEmail, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await loginWithEmail(email, password);
      toast.success("Logged in");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      toast.success("Logged in with Google");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleForgot = () => {
    navigate("/forgot-password", { state: { email } });
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Login to continue your journey</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <div style={{ position: "relative", width: "100%" }}>
            <input
              placeholder="Password"
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />

            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              style={styles.showBtn}
            >
              {show ? "🙈" : "👁️"}
            </button>
          </div>

          <button type="button" onClick={handleForgot} style={styles.forgot}>
            Forgot Password?
          </button>

          <button type="submit" style={styles.loginBtn}>
            Login
          </button>
        </form>

        <button onClick={handleGoogle} style={styles.googleBtn}>
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="google"
            style={{ width: 22, marginRight: 8 }}
          />
          Continue with Google
        </button>

        <div style={styles.bottomText}>
          Don’t have an account? <Link to="/signup" style={styles.link}>Signup</Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    background: "linear-gradient(135deg, #6a11cb, #2575fc)",
  },
  card: {
    width: "100%",
    maxWidth: 400,
    background: "#fff",
    padding: 30,
    borderRadius: 16,
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    textAlign: "center",
  },
  title: {
    marginBottom: 6,
    fontSize: 28,
    fontWeight: "700",
    color: "#333",
  },
  subtitle: {
    color: "#666",
    marginBottom: 25,
  },
  form: {
    width: "100%",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    marginBottom: 15,
    borderRadius: 10,
    border: "1px solid #ccc",
    fontSize: 15,
    transition: "0.3s",
  },
  showBtn: {
    position: "absolute",
    right: 12,
    top: 10,
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: 18,
  },
  forgot: {
    display: "block",
    marginBottom: 15,
    color: "#2575fc",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 14,
    textAlign: "right",
    width: "100%",
  },
  loginBtn: {
    width: "100%",
    padding: "12px 0",
    background: "#2575fc",
    color: "white",
    border: "none",
    borderRadius: 10,
    fontSize: 16,
    cursor: "pointer",
    transition: "0.3s",
    fontWeight: "600",
  },
  googleBtn: {
    marginTop: 15,
    width: "100%",
    padding: "12px 0",
    background: "#fff",
    border: "1px solid #ccc",
    borderRadius: 10,
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: 15,
    fontWeight: "500",
    transition: "0.3s",
  },
  bottomText: {
    marginTop: 20,
    fontSize: 14,
    color: "#444",
  },
  link: {
    color: "#2575fc",
    fontWeight: "600",
    textDecoration: "none",
    marginLeft: 4,
  },
};
