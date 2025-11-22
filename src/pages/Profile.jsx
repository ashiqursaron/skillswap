import React from "react";
import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router-dom";
import "../styles/profile.css"; // <-- add this CSS file

export default function Profile() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <h2 className="profile-title">My Profile</h2>

        <img
          src={user.photoURL || "/default-avatar.png"}
          alt="Profile"
          className="profile-avatar"
        />

        <div className="profile-info">
          <div>
            <strong>Name:</strong> {user.displayName || "N/A"}
          </div>
          <div>
            <strong>Email:</strong> {user.email}
          </div>
        </div>

        <Link to="/profile/update">
          <button className="profile-btn">Update Profile</button>
        </Link>
      </div>
    </div>
  );
}
