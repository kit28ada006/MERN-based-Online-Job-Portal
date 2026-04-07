import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FaLock, FaArrowLeft, FaShieldAlt, FaCheckCircle } from "react-icons/fa";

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

export default function ChangePassword() {
    const { token } = useContext(AuthContext);
    const navigate = useNavigate();

    const [passwords, setPasswords] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setPasswords({ ...passwords, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (passwords.newPassword !== passwords.confirmPassword) {
            return setError("Security keys do not match");
        }
        if (passwords.newPassword.length < 6) {
            return setError("Security key must be at least 6 characters");
        }

        setLoading(true);
        try {
            await axios.put(
                "http://localhost:5000/api/auth/change-password",
                {
                    currentPassword: passwords.currentPassword,
                    newPassword: passwords.newPassword
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setSuccess("Security Protocol Updated. Redirecting...");
            setTimeout(() => navigate(-1), 2000);
        } catch (err) {
            setError(err.response?.data?.message || "Protocol update failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, padding: "80px 5% 100px" }}>
            <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

            <div style={{ maxWidth: 500, margin: "0 auto" }}>
                
                <button 
                  onClick={() => navigate(-1)}
                  style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", color: COLORS.gray, cursor: "pointer", marginBottom: 32, fontWeight: 700 }}
                  onMouseOver={(e) => e.currentTarget.style.color = COLORS.navy}
                  onMouseOut={(e) => e.currentTarget.style.color = COLORS.gray}
                >
                  <FaArrowLeft /> Back to Profile
                </button>

                <div style={{ background: COLORS.white, borderRadius: 24, padding: 48, border: `1px solid ${COLORS.border}`, boxShadow: "0 10px 30px rgba(0, 0, 0, 0.03)" }}>
                    <div style={{ textAlign: "center", marginBottom: 40 }}>
                        <div style={{ width: 64, height: 64, borderRadius: "50%", background: COLORS.lightGray, color: COLORS.navy, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", margin: "0 auto 20px" }}>
                            <FaShieldAlt />
                        </div>
                        <h1 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: 8 }}>Security Protocol</h1>
                        <p style={{ color: COLORS.gray, fontSize: "0.95rem" }}>Update your account access credentials.</p>
                    </div>

                    {error && <div style={{ padding: "14px", background: "#fef2f2", color: "#ef4444", borderRadius: 8, fontSize: "0.85rem", border: "1px solid #fee2e2", marginBottom: 24, fontWeight: 700 }}>{error}</div>}
                    {success && <div style={{ padding: "14px", background: "#f0fdf4", color: "#16a34a", borderRadius: 8, fontSize: "0.85rem", border: "1px solid #dcfce7", marginBottom: 24, fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}><FaCheckCircle /> {success}</div>}

                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                        <div>
                            <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, color: COLORS.gray, textTransform: "uppercase", marginBottom: 10 }}>Current Security Key</label>
                            <input
                                type="password"
                                name="currentPassword"
                                value={passwords.currentPassword}
                                onChange={handleChange}
                                style={{ width: "100%", padding: "14px", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, outline: "none", color: COLORS.navy, fontWeight: 500, boxSizing: "border-box" }}
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <div>
                            <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, color: COLORS.gray, textTransform: "uppercase", marginBottom: 10 }}>New Security Key</label>
                            <input
                                type="password"
                                name="newPassword"
                                value={passwords.newPassword}
                                onChange={handleChange}
                                style={{ width: "100%", padding: "14px", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, outline: "none", color: COLORS.navy, fontWeight: 500, boxSizing: "border-box" }}
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <div>
                            <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, color: COLORS.gray, textTransform: "uppercase", marginBottom: 10 }}>Verify New Key</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={passwords.confirmPassword}
                                onChange={handleChange}
                                style={{ width: "100%", padding: "14px", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, outline: "none", color: COLORS.navy, fontWeight: 500, boxSizing: "border-box" }}
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading} 
                            style={{ width: "100%", padding: 18, background: COLORS.navy, color: "#fff", border: "none", borderRadius: 12, fontWeight: 800, fontSize: "1.1rem", cursor: "pointer", transition: "transform 0.2s", marginTop: 12 }}
                            onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.background = "#0c2b5e"; }}
                            onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.background = COLORS.navy; }}
                        >
                            {loading ? "Transmitting..." : "Update Credentials"}
                        </button>
                    </form>
                </div>

                <p style={{ textAlign: "center", color: COLORS.gray, fontSize: "0.8rem", marginTop: 40 }}>
                   Security managed via **JobPortal** secure environment.
                </p>
            </div>
        </div>
    );
}

