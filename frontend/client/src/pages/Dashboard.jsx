import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiBookmark, FiSend, FiArrowRight, FiLayout } from "react-icons/fi";
import JobCard from "../components/JobCard.jsx";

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

export default function Dashboard() {
  const { token, user } = useContext(AuthContext);
  const [savedJobs, setSavedJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [tab, setTab] = useState("saved");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) return;
    const fetchJobs = async () => {
      try {
        const savedRes = await axios.get("http://localhost:5000/api/user/saved-jobs", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSavedJobs(savedRes.data);
        const appliedRes = await axios.get("http://localhost:5000/api/user/applied-jobs", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAppliedJobs(appliedRes.data);
      } catch (err) {
        console.error("Failed to fetch dashboard jobs:", err);
      }
    };
    fetchJobs();
  }, [token]);

  const jobsToDisplay = tab === "saved" ? savedJobs : appliedJobs;

  return (
    <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, padding: "40px 5% 100px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />
      
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header Section */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
           <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                 <FiLayout style={{ color: COLORS.accent, fontSize: "1.5rem" }} />
                 <span style={{ fontSize: "0.85rem", fontWeight: 800, color: COLORS.accent, letterSpacing: "1px", textTransform: "uppercase" }}>Candidate Portal</span>
              </div>
              <h1 style={{ fontSize: "2.8rem", fontWeight: 800, margin: 0 }}>Dashboard Overview</h1>
              <p style={{ color: COLORS.gray, fontSize: "1.1rem", marginTop: 8 }}>Centralized management for your professional interests.</p>
           </div>
           
           <div style={{ background: COLORS.white, padding: "6px", borderRadius: 14, border: `1px solid ${COLORS.border}`, display: "flex", gap: 4 }}>
              <button
                onClick={() => setTab("saved")}
                style={{ 
                  padding: "10px 24px", 
                  borderRadius: 10, 
                  border: "none", 
                  fontWeight: 800, 
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  background: tab === "saved" ? COLORS.navy : "transparent",
                  color: tab === "saved" ? "#fff" : COLORS.gray,
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
              >
                <FiBookmark /> Saved profiles
              </button>
              <button
                onClick={() => setTab("applied")}
                style={{ 
                  padding: "10px 24px", 
                  borderRadius: 10, 
                  border: "none", 
                  fontWeight: 800, 
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  background: tab === "applied" ? COLORS.navy : "transparent",
                  color: tab === "applied" ? "#fff" : COLORS.gray,
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
              >
                <FiSend /> Transmission History
              </button>
           </div>
        </div>

        {/* Dynamic Content */}
        {jobsToDisplay.length === 0 ? (
          <div style={{ background: COLORS.white, borderRadius: 24, padding: "80px 40px", textAlign: "center", border: `1px solid ${COLORS.border}` }}>
             <div style={{ width: 80, height: 80, borderRadius: "50%", background: COLORS.bg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: "2rem", color: COLORS.border }}>
                {tab === "saved" ? <FiBookmark /> : <FiSend />}
             </div>
             <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: 12 }}>No Active Records</h2>
             <p style={{ color: COLORS.gray, maxWidth: 400, margin: "0 auto 32px", fontSize: "1.05rem" }}>
                {tab === "saved" 
                  ? "You haven't archived any professional opportunities yet." 
                  : "You haven't initiated any professional transmissions yet."}
             </p>
             <button onClick={() => navigate("/jobs")} style={{ padding: "14px 28px", background: COLORS.navy, color: "#fff", border: "none", borderRadius: 10, fontWeight: 800, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 10 }}>
                Explore Career Hub <FiArrowRight />
             </button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: 30 }}>
            {jobsToDisplay.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
