import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import { FaArrowLeft, FaEnvelope, FaPhone, FaDownload, FaUserCircle, FaPaperPlane, FaBriefcase, FaCalendarAlt, FaCheck, FaTimes, FaTimesCircle, FaUsers } from "react-icons/fa";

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

export default function JobApplicants() {
    const { jobId } = useParams();
    const { token, user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [applicants, setApplicants] = useState([]);
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.role !== "recruiter") {
            navigate("/");
            return;
        }

        const fetchData = async () => {
            try {
                const [jobRes, appRes] = await Promise.all([
                    axios.get(`http://localhost:5000/api/jobs/${jobId}`),
                    axios.get(`http://localhost:5000/api/recruiter/applications/job/${jobId}`, {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                ]);
                setJob(jobRes.data);
                setApplicants(appRes.data.applications || appRes.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [jobId, token, user, navigate]);

    const updateStatus = async (appId, status) => {
        try {
            await axios.put(`http://localhost:5000/api/recruiter/applications/${appId}/status`, { status }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setApplicants(applicants.map(a => a._id === appId ? { ...a, status } : a));
        } catch (err) {
            alert("Status update failed.");
        }
    };

    if (loading) return <div style={{ background: COLORS.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: COLORS.navy }}>Synchronizing Applicant Database...</div>;

    return (
        <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, padding: "40px 5% 100px" }}>
            <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                
                {/* Header Navigation */}
                <button 
                  onClick={() => navigate("/recruiter/dashboard")}
                  style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", color: COLORS.gray, cursor: "pointer", marginBottom: 40, fontWeight: 700 }}
                  onMouseOver={(e) => e.currentTarget.style.color = COLORS.navy}
                  onMouseOut={(e) => e.currentTarget.style.color = COLORS.gray}
                >
                  <FaArrowLeft /> Back to Management Console
                </button>

                <div style={{ marginBottom: 60, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}>
                    <div>
                       <h1 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: 12 }}>Applicant Review</h1>
                       <p style={{ color: COLORS.gray, fontSize: "1.1rem" }}>Reviewing candidates for <strong>{job?.title}</strong> - {applicants.length} Total Applications.</p>
                    </div>
                </div>

                {/* Applicants Grid */}
                {applicants.length === 0 ? (
                    <div style={{ padding: "120px 40px", textAlign: "center", background: COLORS.white, borderRadius: 24, border: `1px solid ${COLORS.border}` }}>
                         <FaUsers style={{ fontSize: "4rem", color: COLORS.gray, opacity: 0.2, marginBottom: 24 }} />
                         <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: 16 }}>No Candidates Yet</h3>
                         <p style={{ color: COLORS.gray }}>Applications will appear here as soon as professionals apply to your listing.</p>
                    </div>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                        {applicants.map(app => (
                            <div key={app._id} style={{ background: COLORS.white, borderRadius: 20, border: `1px solid ${COLORS.border}`, padding: 40, boxShadow: "0 4px 6px -1px rgba(0,0,0,0.03)", transition: "all 0.2s" }} onMouseOver={(e) => e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)"} onMouseOut={(e) => e.currentTarget.style.boxShadow = "0 4px 6px -1px rgba(0,0,0,0.03)"}>
                                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 32 }}>
                                    
                                    {/* Left: Identity & Contact */}
                                    <div style={{ flex: 1, minWidth: 300 }}>
                                        <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 24 }}>
                                            <div style={{ width: 64, height: 64, borderRadius: 50, background: COLORS.navy, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.8rem" }}>
                                               <FaUserCircle />
                                            </div>
                                            <div>
                                               <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: COLORS.navy, marginBottom: 4 }}>{app.fullName}</h2>
                                               <div style={{ display: "flex", gap: 20, color: COLORS.gray, fontSize: "0.9rem" }}>
                                                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}><FaEnvelope style={{ color: COLORS.accent }} /> {app.email}</span>
                                                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}><FaPhone style={{ color: COLORS.accent }} /> {app.phone}</span>
                                               </div>
                                            </div>
                                        </div>
                                        
                                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 32 }}>
                                           <div>
                                              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 8 }}>Primary Expertise</label>
                                              <p style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}><FaBriefcase style={{ color: COLORS.accent }} /> {app.skills || "N/A"}</p>
                                           </div>
                                           <div>
                                              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 8 }}>Professional Applied On</label>
                                              <p style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}><FaCalendarAlt style={{ color: COLORS.accent }} /> {new Date(app.appliedAt).toLocaleDateString()}</p>
                                           </div>
                                        </div>

                                        <div style={{ padding: 24, background: COLORS.lightGray, borderRadius: 12 }}>
                                           <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 12 }}>Candidate Statement</label>
                                           <p style={{ fontSize: "0.95rem", lineHeight: 1.6, color: COLORS.navy, fontStyle: "italic" }}>"{app.coverLetter || "No statement provided."}"</p>
                                        </div>
                                    </div>

                                    {/* Right: Actions & Status */}
                                    <div style={{ minWidth: 240, display: "flex", flexDirection: "column", gap: 20, justifyContent: "space-between", alignItems: "flex-end" }}>
                                        <div style={{ textAlign: "right" }}>
                                           <span style={{ 
                                              display: "inline-block", padding: "6px 20px", borderRadius: 50, fontSize: "0.8rem", fontWeight: 800, textTransform: "uppercase", 
                                              background: app.status === "Shortlisted" ? "#f0f9ff" : app.status === "Rejected" ? "#fef2f2" : app.status === "Under Review" ? "#fffbeb" : COLORS.lightGray,
                                              color: app.status === "Shortlisted" ? COLORS.accent : app.status === "Rejected" ? "#ef4444" : app.status === "Under Review" ? "#f59e0b" : COLORS.gray,
                                              border: `1px solid ${app.status === "Shortlisted" ? COLORS.accent : app.status === "Rejected" ? "#f87171" : app.status === "Under Review" ? "#fcd34d" : COLORS.border}`
                                           }}>
                                              Status: {app.status || "Pending"}
                                           </span>
                                        </div>

                                        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
                                            {app.resume && (
                                                <a href={`http://localhost:5000${app.resume}`} target="_blank" rel="noopener noreferrer" style={{ padding: "12px", background: COLORS.white, color: COLORS.navy, border: `1px solid ${COLORS.navy}`, borderRadius: 8, textAlign: "center", fontWeight: 800, textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                                                   <FaDownload /> Review Resume
                                                </a>
                                            )}
                                            
                                            <div style={{ display: "flex", gap: 10 }}>
                                                <button onClick={() => updateStatus(app._id, "Shortlisted")} disabled={app.status === "Shortlisted"} style={{ flex: 1, padding: "12px", background: app.status === "Shortlisted" ? "#e0f2fe" : COLORS.navy, color: app.status === "Shortlisted" ? COLORS.accent : "#fff", border: "none", borderRadius: 8, fontWeight: 800, cursor: app.status === "Shortlisted" ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                                                   <FaCheck /> Shortlist
                                                </button>
                                                <button onClick={() => updateStatus(app._id, "Under Review")} disabled={app.status === "Under Review"} style={{ flex: 1, padding: "12px", background: app.status === "Under Review" ? "#fef3c7" : "#fffbeb", color: "#d97706", border: "1px solid #fcd34d", borderRadius: 8, fontWeight: 800, cursor: app.status === "Under Review" ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                                                   <FaBriefcase /> Under Review
                                                </button>
                                            </div>

                                            <button onClick={() => updateStatus(app._id, "Rejected")} disabled={app.status === "Rejected"} style={{ width: "100%", padding: "12px", background: "#fef2f2", color: "#ef4444", border: "1px solid #fee2e2", borderRadius: 8, fontWeight: 800, cursor: app.status === "Rejected" ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                                               <FaTimes /> Reject
                                            </button>

                                            {app.status === "Shortlisted" && (
                                                <button onClick={() => navigate(`/chat/${app._id}`)} style={{ padding: "12px", background: COLORS.accent, color: "#fff", border: "none", borderRadius: 8, fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                                                   <FaPaperPlane /> Open Chat
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

