import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import { FiMail, FiLock, FiUser, FiBriefcase, FiArrowLeft, FiShield, FiCheckCircle } from "react-icons/fi";

// ── Corporate Design Tokens ──────────────────────────────────────────────
const COLORS = {
  navy: "#0A1F44", 
  white: "#FFFFFF",
  accent: "#3B82F6", // Light Blue
  gray: "#64748B",
  lightGray: "#F1F5F9",
  border: "#E2E8F0",
  bg: "#F8FAFC",
};

export default function UserRegister() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        setLoading(true);
        setError(null);

        try {
            const res = await axios.post("http://localhost:5000/api/auth/register", {
                ...formData,
                role: "user"
            });
            login(res.data.token, res.data.user);
            navigate("/jobs");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))" }}>
            <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

            {/* Left: Branding & Value Proposition */}
            <div style={{ background: COLORS.navy, padding: "80px 10%", color: COLORS.white, display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, opacity: 0.1, pointerEvents: "none" }}>
                   <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <pattern id="grid-reg" width="8" height="8" patternUnits="userSpaceOnUse">
                         <path d="M 8 0 L 0 0 0 8" fill="none" stroke="currentColor" strokeWidth="0.4"/>
                      </pattern>
                      <rect width="100" height="100" fill="url(#grid-reg)" />
                   </svg>
                </div>

                <Link to="/" style={{ color: COLORS.white, textDecoration: "none", fontSize: "1.5rem", fontWeight: 800, display: "flex", alignItems: "center", gap: 10, position: "relative", zIndex: 10 }}>
                   💼 JobPortal
                </Link>

                <div style={{ position: "relative", zIndex: 10 }}>
                   <h2 style={{ fontSize: "3rem", fontWeight: 800, lineHeight: 1.1, marginBottom: 24 }}>Create Your <br/><span style={{ color: COLORS.accent }}>Profile.</span></h2>
                   <p style={{ fontSize: "1.1rem", color: "#94A3B8", lineHeight: 1.6, maxWidth: 450 }}>Join our professional community. Create your profile and connect with top employers.</p>
                   
                   <div style={{ display: "grid", gap: 16, marginTop: 40 }}>
                      {[ "Verified Job Listings", "Direct Employer Contact", "Career Growth Tools" ].map(txt => (
                         <div key={txt} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: "0.95rem", fontWeight: 600, color: "#cbd5e1" }}>
                            <FiCheckCircle style={{ color: COLORS.accent }} /> {txt}
                         </div>
                      ))}
                   </div>
                </div>

                <div style={{ position: "relative", zIndex: 10, padding: "16px 24px", background: "rgba(255, 255, 255, 0.05)", borderRadius: 12, fontSize: "0.85rem", color: "#64748B", display: "inline-flex", width: "fit-content" }}>
                   <FiShield style={{ color: COLORS.accent, marginRight: 10 }} /> Secure Registration Active
                </div>
            </div>

            {/* Right: Registration Interaction */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 40px" }}>
                <div style={{ width: "100%", maxWidth: 460 }}>
                    <div style={{ marginBottom: 40 }}>
                        <h3 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: 8 }}>Candidate Registration</h3>
                        <p style={{ color: COLORS.gray }}>Create your account to start applying.</p>
                    </div>

                    {error && <div style={{ padding: "14px 16px", background: "#fef2f2", color: "#ef4444", borderRadius: 8, fontSize: "0.9rem", border: "1px solid #fee2e2", marginBottom: 32, fontWeight: 700 }}>{error}</div>}

                    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 24 }}>
                        <div>
                           <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 10 }}>Full Name</label>
                           <div style={{ position: "relative" }}>
                              <FiUser style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: COLORS.gray }} />
                              <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={{ width: "100%", background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px 14px 48px", color: COLORS.navy, fontWeight: 500, outline: "none", boxSizing: "border-box" }} placeholder="Your Full Name" />
                           </div>
                        </div>
                        <div>
                           <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 10 }}>Email Address</label>
                           <div style={{ position: "relative" }}>
                              <FiMail style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: COLORS.gray }} />
                              <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} style={{ width: "100%", background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px 14px 48px", color: COLORS.navy, fontWeight: 500, outline: "none", boxSizing: "border-box" }} placeholder="your@email.com" />
                           </div>
                        </div>
                        <div>
                           <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 10 }}>Create Password</label>
                           <div style={{ position: "relative" }}>
                              <FiLock style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: COLORS.gray }} />
                              <input type="password" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} style={{ width: "100%", background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px 14px 48px", color: COLORS.navy, fontWeight: 500, outline: "none", boxSizing: "border-box" }} placeholder="••••••••" />
                           </div>
                        </div>
                        <div>
                           <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 10 }}>Confirm Password</label>
                           <div style={{ position: "relative" }}>
                              <FiLock style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: COLORS.gray }} />
                              <input type="password" required value={formData.confirmPassword} onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} style={{ width: "100%", background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px 14px 48px", color: COLORS.navy, fontWeight: 500, outline: "none", boxSizing: "border-box" }} placeholder="••••••••" />
                           </div>
                        </div>

                        <button type="submit" disabled={loading} style={{ width: "100%", padding: 18, background: COLORS.navy, color: "#fff", border: "none", borderRadius: 8, fontWeight: 800, fontSize: "1.1rem", cursor: "pointer", transition: "transform 0.2s", marginTop: 8 }}>
                           {loading ? "Transmitting..." : "Initialize Profile Onboarding"}
                        </button>

                        <div style={{ textAlign: "center", marginTop: 24, fontSize: "0.9rem", color: COLORS.gray }}>
                           Are you looking for talent? <Link to="/register/recruiter" style={{ color: COLORS.accent, fontWeight: 800, textDecoration: "none" }}>Partner as Employer</Link>
                        </div>
                    </form>

                    <div style={{ marginTop: 60, paddingTop: 40, borderTop: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Link to="/login" style={{ color: COLORS.gray, textDecoration: "none", fontSize: "0.85rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}><FiArrowLeft /> Back to Login</Link>
                        <span style={{ fontSize: "0.7rem", color: COLORS.border, fontWeight: 800 }}>© 2026 CORPORATE NODE</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

