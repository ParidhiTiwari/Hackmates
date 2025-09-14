import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/loader.css"; // to keep background consistent

export default function AuthPage({ onAddProfile }) {
  const [isSignUp, setIsSignUp] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    skills: "",
    city: "",
    level: "beginner",
    teamPreference: "join",
    whatsapp: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignUp) {
      if (!form.name || !form.role) return alert("Enter name and role");
      onAddProfile({
        name: form.name,
        role: form.role,
        skills: form.skills || "Not specified",
        city: form.city || "Unknown",
        level: form.level,
        teamPreference: form.teamPreference,
        whatsapp: form.whatsapp || "NotProvided",
        // optional: allow avatar field (not in form) - App will generate a default avatar
      });
    }
    navigate("/hackers");
  };

  return (
    <div className="auth-wrapper" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {/* background is handled by loader.css (animated gradient + subtle layers) */}
      <div style={{
        background: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(16px)",
        borderRadius: 18,
        padding: "28px",
        width: 420,
        color: "white"
      }}>
        <h2 className="logo-text" style={{ marginBottom: 12 }}>HackMate</h2>

        <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
          <button onClick={() => setIsSignUp(true)} style={isSignUp ? toggleActive : toggleInactive}>Sign Up</button>
          <button onClick={() => setIsSignUp(false)} style={!isSignUp ? toggleActive : toggleInactive}>Sign In</button>
        </div>

        <form onSubmit={handleSubmit}>
          {isSignUp &&
            <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} style={inputStyle} required />
          }

          <input name="email" placeholder="Email" type="email" value={form.email} onChange={handleChange} style={inputStyle} required={!isSignUp ? true : false} />
          <input name="password" placeholder="Password" type="password" value={form.password} onChange={handleChange} style={inputStyle} required />

          {isSignUp && (
            <>
              <input name="role" placeholder="Role (e.g. Frontend Dev)" value={form.role} onChange={handleChange} style={inputStyle} required />
              <input name="skills" placeholder="Skills (comma separated)" value={form.skills} onChange={handleChange} style={inputStyle} />
              <input name="city" placeholder="City" value={form.city} onChange={handleChange} style={inputStyle} />
              <input name="whatsapp" placeholder="WhatsApp (digits)" value={form.whatsapp} onChange={handleChange} style={inputStyle} />
              <select name="level" value={form.level} onChange={handleChange} style={inputStyle}>
                <option value="beginner" >Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
              <select name="teamPreference" value={form.teamPreference} onChange={handleChange} style={inputStyle}>
                <option value="join">I want to JOIN a team</option>
                <option value="form">I want to FORM a team</option>
              </select>
            </>
          )}

          <button type="submit" style={submitButtonStyle}>
            {isSignUp ? "Create Account" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* inline styles used by this page */
const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  marginBottom: 10,
  borderRadius: 10,
  border: "none",
  background: "rgba(249, 249, 249, 0.51)",
  color: "white"
};
const submitButtonStyle = {
  width: "100%",
  padding: 12,
  borderRadius: 22,
  border: "none",
  background: "linear-gradient(90deg,#314755,#26a0da)",
  color: "white",
  fontWeight: 700,
  marginTop: 6,
  cursor: "pointer"
};
const toggleActive = { flex: 1, padding: 10, borderRadius: 10, background: "rgba(255,255,255,0.12)", color: "white", border: "none" };
const toggleInactive = { flex: 1, padding: 10, borderRadius: 10, background: "transparent", color: "rgba(255,255,255,0.75)", border: "none" };
