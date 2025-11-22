import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import "../styles/profile.css"; // Using the same CSS as Profile/Login for consistency

export default function UpdateProfile() {
  const { user, updateUserProfile } = useAuth();
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const navigate = useNavigate();

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateUserProfile({ displayName: name, photoURL: photo });
      toast.success("Profile updated");
      navigate("/profile");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <h2 className="profile-title">Update Profile</h2>

        <form
          onSubmit={handleUpdate}
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          <input
            className="profile-input"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            className="profile-input"
            placeholder="Photo URL"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
          />

          <button type="submit" className="profile-btn">
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
