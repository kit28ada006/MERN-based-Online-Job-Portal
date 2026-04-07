import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCloudUploadAlt, FaPaperPlane, FaBriefcase, FaMapMarkerAlt, FaCalendarAlt, FaLayerGroup } from "react-icons/fa";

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

export default function PostJob() {
    const { token, user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "Full-time",
        location: "",
        salary: "",
        deadline: "",
        qualification: ""
    });

    const [logo, setLogo] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (user?.role !== "recruiter") navigate("/");
    }, [user, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setLogo(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            let logoPath = "";
            if (logo) {
                const logoData = new FormData();
                logoData.append("logo", logo);
                const uploadRes = await axios.post("http://localhost:5000/api/upload/upload-logo", logoData, {
                    headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" }
                });
                logoPath = uploadRes.data.logoPath;
            }

            await axios.post("http://localhost:5000/api/recruiter/post-job", { ...formData, logo: logoPath }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            alert("Position successfully listed on JobPortal.");
            navigate("/recruiter/dashboard");
        } catch (error) {
            console.error(error);
            alert("Listing failed. Please check your data.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, padding: "40px 5% 100px" }}>
             <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />
             
             <div style={{ maxWidth: 900, margin: "0 auto" }}>
                <button 
                  onClick={() => navigate("/recruiter/dashboard")}
                  style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", color: COLORS.gray, cursor: "pointer", marginBottom: 40, fontWeight: 700 }}
                  onMouseOver={(e) => e.currentTarget.style.color = COLORS.navy}
                  onMouseOut={(e) => e.currentTarget.style.color = COLORS.gray}
                >
                  <FaArrowLeft /> Back to Management Console
                </button>

                <div style={{ marginBottom: 40 }}>
                   <h1 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: 8 }}>Initialize Job Listing</h1>
                   <p style={{ color: COLORS.gray, fontSize: "1.1rem" }}>Define the specifications for your next professional engagement.</p>
                </div>

                <form onSubmit={handleSubmit} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 24, padding: 48, boxShadow: "0 10px 30px rgba(0, 0, 0, 0.03)" }}>
                    
                    {/* Position Details Header */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, marginBottom: 32 }}>
                        <div>
                           <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}><FaBriefcase style={{ color: COLORS.accent }} /> Position Title *</label>
                           <input type="text" name="title" value={formData.title} onChange={handleChange} required style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px", color: COLORS.navy, outline: "none", boxSizing: "border-box", fontWeight: 500 }} placeholder="e.g. Senior Software Architect" />
                        </div>
                        <div>
                           <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}><FaLayerGroup style={{ color: COLORS.accent }} /> Engagement Category</label>
                           <select name="category" value={formData.category} onChange={handleChange} style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px", color: COLORS.navy, outline: "none" }}>
                              <option>Full-time</option>
                              <option>Internship</option>
                              <option>Project-based</option>
                              <option>Remote</option>
                           </select>
                        </div>
                        <div>
                           <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}><FaMapMarkerAlt style={{ color: COLORS.accent }} /> Primary Location *</label>
                           <input type="text" name="location" value={formData.location} onChange={handleChange} required style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px", color: COLORS.navy, outline: "none", boxSizing: "border-box", fontWeight: 500 }} placeholder="City or Global Remote" />
                        </div>
                        <div>
                           <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}><FaCalendarAlt style={{ color: COLORS.accent }} /> Application Deadline</label>
                           <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px", color: COLORS.navy, outline: "none", boxSizing: "border-box", fontWeight: 500 }} />
                        </div>
                    </div>

                    <div style={{ marginBottom: 32 }}>
                        <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}>Organization Identity / Logo</label>
                        <div style={{ cursor: "pointer", position: "relative", background: COLORS.bg, border: `2px dashed ${COLORS.border}`, borderRadius: 12, padding: "40px 20px", textAlign: "center", transition: "all 0.2s" }} onMouseOver={(e) => e.currentTarget.style.borderColor = COLORS.accent} onMouseOut={(e) => e.currentTarget.style.borderColor = COLORS.border}>
                           <input type="file" accept="image/*" onChange={handleFileChange} style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer" }} />
                           <FaCloudUploadAlt style={{ fontSize: "2.5rem", color: COLORS.gray, marginBottom: 12 }} />
                           <p style={{ color: COLORS.navy, fontWeight: 700, fontSize: "1rem" }}>{logo ? logo.name : "Select organization asset"}</p>
                           <p style={{ color: COLORS.gray, fontSize: "0.8rem" }}>PNG or JPG (Recommended 512x512)</p>
                        </div>
                    </div>

                    <div style={{ marginBottom: 32 }}>
                        <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}>Role Compensation (Optional)</label>
                        <input type="text" name="salary" value={formData.salary} onChange={handleChange} style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px", color: COLORS.navy, outline: "none", boxSizing: "border-box", fontWeight: 500 }} placeholder="e.g. $120k - $150k" />
                    </div>

                    <div style={{ marginBottom: 32 }}>
                        <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}>profile Requirements / Qualifications</label>
                        <textarea name="qualification" value={formData.qualification} onChange={handleChange} rows={3} style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px", color: COLORS.navy, outline: "none", boxSizing: "border-box", resize: "none", fontWeight: 500 }} placeholder="Degrees, certifications, or specific years of experience..." />
                    </div>

                    <div style={{ marginBottom: 48 }}>
                        <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}>Professional Narrative / Description *</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} required rows={8} style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px", color: COLORS.navy, outline: "none", boxSizing: "border-box", resize: "none", fontSize: "1rem", lineHeight: 1.6, fontWeight: 500 }} placeholder="Describe the daily impact and expectations for this role..." />
                    </div>

                    <button 
                       type="submit" disabled={submitting}
                       style={{ width: "100%", padding: 18, background: COLORS.navy, color: "#fff", borderRadius: 8, border: "none", fontWeight: 800, fontSize: "1.1rem", cursor: "pointer", transition: "all 0.25s ease", opacity: submitting ? 0.7 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}
                       onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.background = "#0c2b5e"; }}
                       onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.background = COLORS.navy; }}
                    >
                        <FaPaperPlane /> {submitting ? "Transmitting..." : "Initialize Formal Listing"}
                    </button>
                </form>
             </div>
        </div>
    );
}
