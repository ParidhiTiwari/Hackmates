import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "../index.css";
import '../App.css';

export default function HackMate({ profiles = [] }) {
  const navigate = useNavigate();
  const searchInputRef = useRef();

  // wishlist managed locally (Set of ids)
  const [wishlist, setWishlist] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [formingTeam, setFormingTeam] = useState(false);
  const [teamMembers, setTeamMembers] = useState([]);
  const [showTeamList, setShowTeamList] = useState(false);

  // local page entry fade loader (small)
  const [localLoading, setLocalLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLocalLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const s = localStorage.getItem("hm_wishlist");
    if (s) setWishlist(new Set(JSON.parse(s)));
  }, []);

  useEffect(() => {
    localStorage.setItem("hm_wishlist", JSON.stringify(Array.from(wishlist)));
  }, [wishlist]);

  const toggleWishlist = (id) => {
    const copy = new Set(wishlist);
    if (copy.has(id)) copy.delete(id);
    else copy.add(id);
    setWishlist(copy);
  };

  const filteredProfiles = (profiles || []).filter((profile) => {
    const searchString = `${profile.skills || ""} ${profile.name || ""} ${profile.role || ""}`.toLowerCase();
    const matchesSearch = searchString.includes(searchQuery.toLowerCase());
    const matchesLevel = selectedLevel === "all" || (profile.level === selectedLevel);
    const matchesWishlist = !showWishlistOnly || wishlist.has(profile.id);
    return matchesSearch && matchesLevel && matchesWishlist;
  });

  // Handler for toggling team membership
  const handleToggleTeamMember = (profile) => {
    if (teamMembers.some(member => member.id === profile.id)) {
      setTeamMembers(teamMembers.filter(m => m.id !== profile.id));
    } else {
      setTeamMembers([...teamMembers, profile]);
    }
  };

  const [chatOpen, setChatOpen] = useState(false);
  const [chatUser, setChatUser] = useState(null);
  const [chatMessages, setChatMessages] = useState(() => {
    const saved = localStorage.getItem("hm_chat_messages");
    return saved ? JSON.parse(saved) : {};
  });

  const [chatInput, setChatInput] = useState("");

  useEffect(() => {
    localStorage.setItem("hm_chat_messages", JSON.stringify(chatMessages));
  }, [chatMessages]);

  if (localLoading) return null; // let App loader handle main wait

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <div className="sidebar">
        <button
          onClick={() => {
            setSearchQuery("");
            setSelectedLevel("all");
            setShowWishlistOnly(false);
            setFormingTeam(false);
            setShowTeamList(false);
          }}
          title="Home"
        >
          <i className="fas fa-home"></i>
        </button>
        <button
          title="Search"
          onClick={() => {
            setShowTeamList(false);
            setFormingTeam(false);
            setTimeout(() => searchInputRef.current?.focus(), 100);
          }}
        >
          <i className="fas fa-search"></i>
        </button>
        <button
          title="Team"
          onClick={() => {
            setShowTeamList(!showTeamList);
            setFormingTeam(false);
          }}
        >
          <i className="fas fa-users"></i>
        </button>
        <button
          onClick={() => navigate("/")}
          style={{
            marginTop: "auto",
            marginBottom: 20,
            background: "none",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            fontSize: 28, // Increased size
            display: "flex",
            alignItems: "center",
            gap: 8
          }}
          title="Sign Out"
        >
          <i className="fas fa-sign-out-alt"></i>
        </button>
      </div>

      {/* Topbar */}
      <div className="topbar">
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span className="logo-text">HackMate</span>
        </div>

        <div style={{ flex: 1, maxWidth: 600, margin: "0 1.5rem" }}>
          <input
            ref={searchInputRef}
            className="search-input"
            placeholder="Search by skill, name, or role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button className="btn-glass" onClick={() => setFormingTeam(!formingTeam)}>
            <i className="fas fa-users me-2"></i> Manage your team
          </button>
          <button
            onClick={() => setShowWishlistOnly(!showWishlistOnly)}
            className="wishlist-btn-plain"
            title="Wishlist"
            style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", boxShadow: "none", padding: 0 }}
          >
            <i className={`fa${showWishlistOnly ? "s" : "r"} fa-heart`} style={{ fontSize: 22, color: "#fff" }}></i>
            <span className="wishlist-count">{wishlist.size}</span>
          </button>
        </div>
      </div>

      {/* Level filters */}
      <div className="level-filters">
        {["all", "beginner", "intermediate", "advanced"].map((lvl) => (
          <button
            key={lvl}
            onClick={() => setSelectedLevel(lvl)}
            style={{
              borderRadius: 20,
              padding: "8px 18px",
              border: selectedLevel === lvl ? "none" : "1px solid rgba(255,255,255,0.15)",
              background: selectedLevel === lvl ? "white" : "transparent",
              color: selectedLevel === lvl ? "#222" : "white",
              minWidth: 120,
              textTransform: "capitalize"
            }}
          >
            {lvl === "all" ? "All Levels" : lvl}
          </button>
        ))}
      </div>

      {/* Main content */}
      <div className="main-area">
        <div className="profile-grid">
          {filteredProfiles.length === 0 && (
            <div style={{ color: "rgba(255,255,255,0.9)", textAlign: "center", padding: 48 }}>
              No profiles match. Try changing filters or add a new profile from the sign-up page.
            </div>
          )}

          {filteredProfiles
            .filter(profile => !formingTeam || profile.teamPreference === "join")
            .map((profile) => (
              <motion.div
                key={profile.id}
                className="card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                style={
                  formingTeam && profile.teamPreference === "join"
                    ? { cursor: "pointer", border: "2px solid #61dafb" }
                    : {}
                }
              >
                <div style={{ textAlign: "center", marginBottom: 8 }}>
                  <img className="avatar" src={profile.avatar} alt={profile.name} />
                  <h5 style={{ margin: "8px 0 4px", fontWeight: 700 }}>{profile.name}</h5>
                  <p className="small-muted" style={{ margin: 0 }}>{profile.role}</p>
                  <div style={{ marginTop: 8 }}>
                    <span className={`badge-level`} style={{
                      background: profile.level === "beginner" ? "#2ecc71" : profile.level === "intermediate" ? "#f1c40f" : "#e74c3c",
                      color: "#fff",
                      padding: "6px 10px",
                      borderRadius: 999
                    }}>{profile.level}</span>
                  </div>
                </div>

                <div style={{ marginTop: 10 }}>
                  <small className="small-muted">Experience</small>
                  <p style={{ margin: "6px 0 10px", fontWeight: 600 }}>{profile.experience || "0 hackathons"}</p>

                  <small className="small-muted">City</small>
                  <p style={{ margin: "6px 0 10px", fontWeight: 600 }}>{profile.city || "Unknown"}</p>

                  <small className="small-muted">Skills</small>
                  <p style={{ margin: "6px 0 10px", fontWeight: 600 }}>{profile.skills || "Not specified"}</p>

                  <small className="small-muted">Looking For</small>
                  <p style={{ margin: "6px 0 10px", fontWeight: 600 }}>
                    {profile.teamPreference === "join" ? <span><i className="fas fa-user-plus me-2"></i> To Join a Team</span> : <span><i className="fas fa-users me-2"></i> To Form a New Team</span>}
                  </p>
                </div>

                <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                <button
                className="btn-glass"
                style={{ flex: 1, textAlign: "center", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
                onClick={() => {
                  setChatUser(profile);
                  setChatOpen(true);
                }}
              >
                <i className="fas fa-comments" style={{ marginRight: 8 }}></i>Chat Now
              </button>

                  <button
                    className="wish-btn"
                    onClick={() => toggleWishlist(profile.id)}
                    title="Add to wishlist"
                  >
                    <i className={`fa${wishlist.has(profile.id) ? "s" : "r"} fa-heart`} style={{ color: wishlist.has(profile.id) ? "#ff6b6b" : "white" }} />
                  </button>
                </div>

                {/* Add/Remove from Team button */}
                {formingTeam && profile.teamPreference === "join" && (
                  <button
                    style={{
                      marginTop: 10,
                      background: teamMembers.some(member => member.id === profile.id) ? "#e74c3c" : "#26a0da",
                      color: "#fff",
                      border: "none",
                      borderRadius: 6,
                      padding: "6px 14px",
                      cursor: "pointer",
                      fontWeight: 600,
                      opacity: 1
                    }}
                    onClick={() => handleToggleTeamMember(profile)}
                  >
                    {teamMembers.some(member => member.id === profile.id) ? "Uninvite" : "Invite to Team"}
                  </button>
                )}
              </motion.div>
            ))}
        </div>

        {/* Team Members List (Sidebar) */}
        {showTeamList && (
          <div style={{
            position: "absolute",
            left: "70px",
            bottom: "80px",
            background: "#222",
            color: "#fff",
            borderRadius: 8,
            padding: "12px 18px",
            minWidth: 180,
            zIndex: 10
          }}>
            <strong>Team Members Invited:</strong>
            <ul style={{ listStyle: "none", padding: 0, margin: "8px 0 0 0" }}>
              {teamMembers.length === 0 && <li style={{ color: "#aaa" }}>No members yet</li>}
              {teamMembers.map(member => (
                <li key={member.id}>{member.name}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Explore Hackathons button (newly added) */}
      <div style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        zIndex: 1000
      }}>
        <button
          className="btn-glass"
          style={{ fontWeight: 600 }}
          onClick={() => navigate("/hackathons")}
        >
          <i className="fas fa-rocket" style={{ marginRight: 8 }}></i>
          Explore Hackathons
        </button>
      </div>

      {/* Chat UI */}
      {chatOpen && chatUser && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(0,0,0,0.45)",
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <div style={{
            background: "#232946",
            borderRadius: 16,
            width: 350,
            maxWidth: "90vw",
            minHeight: 420,
            boxShadow: "0 4px 32px 0 rgba(0,0,0,0.18)",
            display: "flex",
            flexDirection: "column"
          }}>
            <div style={{
              padding: "18px 20px",
              borderBottom: "1px solid #314755",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <img src={chatUser.avatar} alt={chatUser.name} style={{ width: 38, height: 38, borderRadius: "50%" }} />
                <span style={{ color: "#fff", fontWeight: 600 }}>{chatUser.name}</span>
              </div>
              <button
                style={{
                  background: "none",
                  border: "none",
                  color: "#fff",
                  fontSize: 22,
                  cursor: "pointer"
                }}
                onClick={() => setChatOpen(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div style={{
              flex: 1,
              padding: 18,
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 10
            }}>
              {(chatMessages[chatUser.id] || []).map((msg, idx) => (
                <div key={idx} style={{
                  alignSelf: msg.fromMe ? "flex-end" : "flex-start",
                  background: msg.fromMe ? "#26a0da" : "#314755",
                  color: "#fff",
                  borderRadius: 12,
                  padding: "8px 14px",
                  maxWidth: "80%"
                }}>
                  {msg.text}
                </div>
              ))}
            </div>
            <form
              style={{
                display: "flex",
                borderTop: "1px solid #314755",
                padding: 12,
                gap: 8
              }}
              onSubmit={e => {
                e.preventDefault();
                if (!chatInput.trim()) return;
                setChatMessages(prev => ({
                  ...prev,
                  [chatUser.id]: [
                    ...(prev[chatUser.id] || []),
                    { text: chatInput, fromMe: true }
                  ]
                }));
                setChatInput("");
              }}
            >
              <input
                type="text"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="Type a message..."
                style={{
                  flex: 1,
                  borderRadius: 8,
                  border: "none",
                  padding: "10px 12px",
                  background: "#1a1f2b",
                  color: "#fff"
                }}
              />
              <button
                type="submit"
                style={{
                  background: "linear-gradient(90deg,#314755,#26a0da)",
                  border: "none",
                  borderRadius: 8,
                  color: "#fff",
                  fontWeight: 700,
                  padding: "0 18px",
                  cursor: "pointer"
                }}
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
