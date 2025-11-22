import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import toast from "react-hot-toast";
import "../styles/navbar.css";
import defaultAvatar from "/images/default-avatar.png";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out");
      navigate("/");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <header className="site-navbar sticky top-0 z-50">
      <nav className="container mx-auto px-4 md:px-8 lg:px-16 py-3 flex items-center justify-between h-20">
        {/* LEFT: Logo */}
        <div className="flex items-center gap-3">
          <Link to="/" className="brand inline-flex items-center gap-3">
            <div className="brand-mark">
              {/* Simple SVG mark (keeps it on-theme without external image) */}
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden>
                <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" className="brand-mark-fill" />
                <path d="M7 12h10M7 8h10" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-xl md:text-2xl font-semibold brand-text">SkillSwap</span>
          </Link>
        </div>

        {/* CENTER (desktop): Nav links */}
        <div className="hidden lg:flex lg:items-center lg:gap-8">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/profile" className="nav-link">My Profile</Link>
          {/* add more links as needed */}
        </div>

        {/* RIGHT: Actions */}
        <div className="flex items-center gap-3">
          {/* Auth buttons (desktop) */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative dropdown">
                <button className="avatar-btn" aria-haspopup="true" aria-expanded="false">
                  <img
                    alt="avatar"
                    src={user.photoURL || defaultAvatar}
                    title={user.displayName || user.email}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </button>

                <div className="dropdown-panel">
                  <Link to="/profile" className="dropdown-item">Profile</Link>
                  <button onClick={handleLogout} className="dropdown-item">Logout</button>
                </div>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-ghost">Login</Link>
                <Link to="/signup" className="btn-primary">Signup</Link>
              </>
            )}
          </div>

          {/* Mobile: hamburger */}
          <div className="md:hidden relative">
            <input id="nav-toggle" className="nav-toggle" type="checkbox" />
            <label htmlFor="nav-toggle" className="hamburger" aria-label="Toggle menu">
              <span></span><span></span><span></span>
            </label>

            <div className="mobile-menu">
              <Link to="/" className="mobile-link">Home</Link>
              <Link to="/profile" className="mobile-link">My Profile</Link>

              {user ? (
                <>
                  <div className="mobile-divider" />
                  <div className="mobile-user">
                    <img alt="avatar" src={user.photoURL || defaultAvatar} className="w-10 h-10 rounded-full object-cover" />
                    <div className="ml-3">
                      <div className="font-medium">{user.displayName || user.email}</div>
                      <button onClick={handleLogout} className="mobile-logout">Logout</button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="mobile-divider" />
                  <Link to="/login" className="mobile-link">Login</Link>
                  <Link to="/signup" className="mobile-link mobile-link-cta">Signup</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
