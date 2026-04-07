import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import axios from "axios";
import { FiLock, FiMail, FiUser, FiArrowLeft, FiShield } from "react-icons/fi";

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

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);
      login(res.data.token, res.data.user);
      if (res.data.user.role === "recruiter") {
        navigate("/recruiter/dashboard");
      } else if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/jobs");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

      {/* Left: Branding & Visuals */}
      <div style={{ background: COLORS.navy, padding: "80px 10%", color: COLORS.white, display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.1, pointerEvents: "none" }}>
           <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
              <pattern id="grid-auth" width="10" height="10" patternUnits="userSpaceOnUse">
                 <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
              <rect width="100" height="100" fill="url(#grid-auth)" />
           </svg>
        </div>
        
        <Link to="/" style={{ color: COLORS.white, textDecoration: "none", fontSize: "1.5rem", fontWeight: 800, display: "flex", alignItems: "center", gap: 10, position: "relative", zIndex: 10 }}>
           💼 JobPortal
        </Link>

        <div style={{ position: "relative", zIndex: 10 }}>
           <h2 style={{ fontSize: "3rem", fontWeight: 800, lineHeight: 1.1, marginBottom: 24 }}>Welcome to your <br/><span style={{ color: COLORS.accent }}>Career Portal.</span></h2>
           <p style={{ fontSize: "1.1rem", color: "#94A3B8", lineHeight: 1.6, maxWidth: 450 }}>Log in to manage your profile or discover your next career opportunity.</p>
        </div>

        <div style={{ position: "relative", zIndex: 10, padding: 32, background: "rgba(255, 255, 255, 0.05)", borderRadius: 16, border: "1px solid rgba(255, 255, 255, 0.1)", fontSize: "0.9rem", color: "#64748B" }}>
           <p style={{ margin: 0, display: "flex", alignItems: "center", gap: 10 }}><FiShield style={{ color: COLORS.accent }} /> Secure Login Active</p>
        </div>
      </div>

      {/* Right: Interaction Console */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "40px" }}>
         <div style={{ width: "100%", maxWidth: 420 }}>
            <div style={{ marginBottom: 48 }}>
               <h3 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: 8 }}>Account Login</h3>
               <p style={{ color: COLORS.gray }}>Enter your email and password to continue.</p>
            </div>

            {error && <div style={{ padding: "14px 16px", background: "#fef2f2", color: "#ef4444", borderRadius: 8, fontSize: "0.9rem", border: "1px solid #fee2e2", marginBottom: 32, fontWeight: 600 }}>{error}</div>}

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 24 }}>
               <div className="input-group">
                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 12 }}>Email Address</label>
                  <div style={{ position: "relative" }}>
                     <FiMail style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: COLORS.gray }} />
                     <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} style={{ width: "100%", background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px 14px 48px", color: COLORS.navy, fontWeight: 500, outline: "none", boxSizing: "border-box" }} placeholder="name@company.com" />
                  </div>
               </div>
               <div className="input-group">
                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 12 }}>Password</label>
                  <div style={{ position: "relative" }}>
                     <FiLock style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: COLORS.gray }} />
                     <input type="password" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} style={{ width: "100%", background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px 14px 48px", color: COLORS.navy, fontWeight: 500, outline: "none", boxSizing: "border-box" }} placeholder="••••••••" />
                  </div>
               </div>

               <button type="submit" disabled={loading} style={{ width: "100%", padding: 18, background: COLORS.navy, color: "#fff", border: "none", borderRadius: 8, fontWeight: 800, fontSize: "1.1rem", cursor: "pointer", transition: "transform 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
                  {loading ? "Logging in..." : "Login"}
               </button>

               <div style={{ textAlign: "center", marginTop: 24, fontSize: "0.9rem", color: COLORS.gray }}>
                  Don't have an account? <Link to="/register/user" style={{ color: COLORS.accent, fontWeight: 700, textDecoration: "none" }}>Sign Up</Link>
               </div>
            </form>

            <div style={{ marginTop: 60, paddingTop: 40, borderTop: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
               <Link to="/" style={{ color: COLORS.gray, textDecoration: "none", fontSize: "0.85rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}><FiArrowLeft /> Back to Home</Link>
               <span style={{ fontSize: "0.7rem", color: COLORS.border, fontWeight: 800 }}>© 2026 JOBPORTAL</span>
            </div>
         </div>
      </div>
    </div>
  );
}

