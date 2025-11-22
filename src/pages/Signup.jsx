import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import "../styles/auth.css";   // <-- add this

export default function Signup() {
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const { registerWithEmail, loginWithGoogle, updateUserProfile } = useAuth();
  const navigate = useNavigate();

  const validatePassword = (pw) => {
    const hasUpper = /[A-Z]/.test(pw);
    const hasLower = /[a-z]/.test(pw);
    const longEnough = pw.length >= 6;
    return { hasUpper, hasLower, longEnough, valid: hasUpper && hasLower && longEnough };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { valid, hasUpper, hasLower, longEnough } = validatePassword(password);

    if (!valid) {
      return toast.error(
        `Password must contain: ${!hasUpper ? "Uppercase " : ""}${
          !hasLower ? "Lowercase " : ""
        }${!longEnough ? "6+ chars" : ""}`
      );
    }

    try {
      await registerWithEmail(email, password);
      await updateUserProfile({ displayName: name, photoURL: photo });
      toast.success("Account created");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      toast.success("Signed in with Google");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            className="auth-input"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            className="auth-input"
            placeholder="Photo URL (optional)"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
          />

          <input
            className="auth-input"
            placeholder="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div className="auth-password-wrapper">
            <input
              className="auth-input"
              placeholder="Password"
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="auth-show-btn"
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" className="auth-btn-primary">Register</button>
        </form>

        <button className="auth-btn-google" onClick={handleGoogle}>
          Continue with Google
        </button>

        <p className="auth-footer">
          Already have an account?
          <Link to="/login" className="auth-link"> Login</Link>
        </p>
      </div>
    </div>
  );
}
