import React, { useState } from "react";
import { useParams } from "react-router-dom";
import skills from "../data/skills.json";
import toast from "react-hot-toast";

export default function SkillDetails() {
  const { skillId } = useParams();
  const skill = skills.find((x) => String(x.skillId) === String(skillId));

  const [form, setForm] = useState({ name: "", email: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Booking request submitted!");
    setForm({ name: "", email: "" });
  };

  if (!skill)
    return (
      <div style={{ padding: 40, fontSize: 18 }}>
        Skill not found
      </div>
    );

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "40px auto",
        padding: 30,
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        fontFamily: "sans-serif",
      }}
    >
      {/* Header */}
      <h2
        style={{
          fontSize: 32,
          marginBottom: 20,
          fontWeight: 600,
          color: "#222",
        }}
      >
        {skill.skillName}
      </h2>

      {/* Image */}
      <img
        src={skill.image}
        alt=""
        style={{
          width: "100%",
          maxHeight: 350,
          objectFit: "cover",
          borderRadius: 10,
          marginBottom: 20,
        }}
      />

      {/* Description */}
      <p style={{ fontSize: 16, lineHeight: "1.6", color: "#444", marginBottom: 20 }}>
        {skill.description}
      </p>

      {/* Skill Info Card */}
      <div
        style={{
          background: "#aba8e7",
          padding: 20,
          borderRadius: 10,
          marginBottom: 30,
          border: "1px solid #e5e5e5",
        }}
      >
        <ul style={{ margin: 0, padding: 0, listStyle: "none", fontSize: 16 }}>
          <li style={{ marginBottom: 8 }}>
            <strong>Provider:</strong> {skill.providerName} ({skill.providerEmail})
          </li>
          <li style={{ marginBottom: 8 }}>
            <strong>Price:</strong> ${skill.price}
          </li>
          <li style={{ marginBottom: 8 }}>
            <strong>Rating:</strong> ⭐ {skill.rating}
          </li>
          <li style={{ marginBottom: 8 }}>
            <strong>Slots Available:</strong> {skill.slotsAvailable}
          </li>
        </ul>
      </div>

      {/* Booking Form */}
      <h3 style={{ fontSize: 24, marginBottom: 15, color: "#222" }}>Book a Session</h3>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 15 }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={{ marginBottom: 6, fontSize: 15 }}>Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{
              padding: 12,
              borderRadius: 8,
              border: "1px solid #ccc",
              fontSize: 15,
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={{ marginBottom: 6, fontSize: 15 }}>Email</label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{
              padding: 12,
              borderRadius: 8,
              border: "1px solid #ccc",
              fontSize: 15,
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            background: "#4A90E2",
            color: "white",
            padding: "12px 0",
            border: "none",
            borderRadius: 8,
            fontSize: 16,
            cursor: "pointer",
            marginTop: 10,
            transition: "0.2s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#367BCF")}
          onMouseOut={(e) => (e.target.style.background = "#4A90E2")}
        >
          Submit
        </button>
      </form>
    </div>
  );
}
