import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Loader from "./components/Loader";
import AuthPage from "./pages/AuthPage";
import HackMate from "./pages/HackMate";
import Features from "./pages/Features";
import About from "./pages/About";
import Hackathons from "./pages/Hackathons";

import "./styles/loader.css"; // shared loader + global animated gradient
import "./index.css"; // your other global styles (keep as-is)

export default function App() {
  const [loading, setLoading] = useState(true);
  const [profiles, setProfiles] = useState(() => {
    // preload the same sample profiles you had before
    const preset = [
      {
        id: "paridhi",
        name: "Paridhi",
        role: "Graphic Designer",
        experience: "8 hackathons",
        city: "Bangalore",
        skills: "Pytorch, UI/UX, Figma",
        teamPreference: "form",
        level: "beginner",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        whatsapp: "911234567890"
      },
      {
        id: "bharath",
        name: "Bharath",
        role: "Frontend Dev",
        experience: "4 hackathons",
        city: "Noida",
        skills: "JS, React, HTML, CSS",
        teamPreference: "join",
        level: "intermediate",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        whatsapp: "911234567891"
      },
      {
        id: "vishnu",
        name: "Vishnu",
        role: "Backend Dev",
        experience: "10 hackathons",
        city: "Goa",
        skills: "Node.js, MongoDB, APIs",
        teamPreference: "form",
        level: "advanced",
        avatar: "https://randomuser.me/api/portraits/men/65.jpg",
        whatsapp: "911234567892"
      }
    ];

    // If you stored profiles manually in localStorage previously, you could load them here.
    try {
      const saved = localStorage.getItem("profiles");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return preset;
  });

  useEffect(() => {
    // auto-hide loader after 3 seconds
    const t = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(t);
  }, []);

  const handleAddProfile = (profileData) => {
    // keep same shape as your existing cards
    const newProfile = {
      experience: profileData.experience || "0 hackathons",
      city: profileData.city || "Unknown",
      whatsapp: profileData.whatsapp || "Not provided",
      ...profileData,
      id: (profileData.name || "user").toLowerCase().replace(/\s/g, "") + Date.now(),
      avatar: profileData.avatar || `https://i.pravatar.cc/150?u=${encodeURIComponent(profileData.name || Date.now())}`
    };
    const updated = [newProfile, ...profiles];
    setProfiles(updated);
    try { localStorage.setItem("profiles", JSON.stringify(updated)); } catch (e) {}
  };

  return (
    <Router>
      {loading ? (
        <Loader />
      ) : (
        <Routes>
          {/* AuthPage has the Sign Up / Sign In toggle and calls onAddProfile when signing up */}
          <Route path="/" element={<AuthPage onAddProfile={handleAddProfile} />} />
          {/* Dashboard that shows cards — it receives profiles as prop */}
          <Route path="/hackers" element={<HackMate profiles={profiles} />} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<About />} />
          <Route path="/hackathons" element={<Hackathons />} />
        </Routes>
      )}
    </Router>
  );
}
