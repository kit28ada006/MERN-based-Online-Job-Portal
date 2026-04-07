import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import StatusBadge from "../components/StatusBadge.jsx";
import { FiMapPin, FiBriefcase, FiCalendar, FiChevronRight, FiMessageSquare } from "react-icons/fi";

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

export default function AppliedJobs() {
  const { token } = useContext(AuthContext);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get("http://localhost:5000/api/user/applied-jobs", config);
        setApplications(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchAppliedJobs();
  }, [token]);

  if (loading) return <div style={{ background: COLORS.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: COLORS.navy }}>Synchronizing History...</div>;

  return (
    <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, padding: "40px 5% 100px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60, flexWrap: "wrap", gap: 24 }}>
          <div>
            <h1 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: 12 }}>Application Record</h1>
            <p style={{ color: COLORS.gray, fontSize: "1.1rem" }}>History of your professional movements and statuses.</p>
          </div>
          <div style={{ padding: "12px 24px", background: COLORS.white, borderRadius: 12, border: `1px solid ${COLORS.border}`, fontWeight: 800, color: COLORS.accent, boxShadow: "0 4px 6px -1px rgba(0,0,0,0.03)" }}>
            {applications.length} Records
          </div>
        </div>

        {applications.length === 0 ? (
          <div style={{ padding: "120px 40px", textAlign: "center", background: COLORS.white, borderRadius: 24, border: `1px solid ${COLORS.border}` }}>
            <FiBriefcase style={{ fontSize: "4rem", color: COLORS.gray, opacity: 0.2, marginBottom: 24 }} />
            <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: 16 }}>No Records Detected</h3>
            <p style={{ color: COLORS.gray, marginBottom: 32 }}>Your professional history with JobPortal begins with your first application.</p>
            <button
               onClick={() => navigate("/jobs")}
               style={{ padding: "14px 40px", background: COLORS.navy, color: "#fff", borderRadius: 8, border: "none", fontWeight: 800, cursor: "pointer" }}
            >
              Discover Roles
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {applications.map((app) => (
              <div
                key={app._id}
                onClick={() => navigate(`/jobs/${app.jobId?._id}`)}
                style={{ 
                  background: COLORS.white, 
                  borderRadius: 16, 
                  padding: "24px 32px", 
                  border: `1px solid ${COLORS.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 32,
                  cursor: "pointer",
                  transition: "all 0.2s linear",
                  flexWrap: "wrap",
                  boxShadow: "0 4px 6px -1px rgba(0,0,0,0.03)"
                }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = COLORS.accent; e.currentTarget.style.transform = "translateX(8px)"; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "translateX(0)"; }}
              >
                {/* Job Summary */}
                <div style={{ display: "flex", alignItems: "center", gap: 24, flex: 1, minWidth: 300 }}>
                  <div style={{ width: 60, height: 60, borderRadius: 12, background: COLORS.lightGray, border: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: 800, flexShrink: 0 }}>
                    {app.jobId?.company[0] || "C"}
                  </div>
                  <div>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: COLORS.navy, marginBottom: 4 }}>{app.jobId?.title || "Position Title"}</h3>
                    <div style={{ display: "flex", gap: 20, alignItems: "center", color: COLORS.gray, fontSize: "0.9rem" }}>
                      <span style={{ color: COLORS.accent, fontWeight: 700 }}>{app.jobId?.company || "Organization"}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: 6 }}><FiMapPin /> {app.jobId?.location || "N/A"}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: 6 }}><FiCalendar /> {new Date(app.appliedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                {/* Status & Chat */}
                <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                   <StatusBadge status={app.status} />
                   
                   {app.status === "Shortlisted" ? (
                     <button
                       onClick={(e) => { e.stopPropagation(); navigate(`/chat/${app._id}`); }}
                       style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", background: "#f0f9ff", color: COLORS.accent, border: "none", borderRadius: 8, fontWeight: 800, cursor: "pointer", transition: "all 0.2s" }}
                       onMouseOver={(e) => e.currentTarget.style.background = "#e0f2fe"}
                       onMouseOut={(e) => e.currentTarget.style.background = "#f0f9ff"}
                     >
                       <FiMessageSquare /> Messages
                     </button>
                   ) : (
                     <div style={{ fontSize: "1.2rem", color: COLORS.gray, opacity: 0.3 }}><FiChevronRight /></div>
                   )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
