import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { FiBookmark, FiArrowLeft } from "react-icons/fi";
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

export default function SavedJobs() {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedJobs = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/user/saved-jobs", {
            headers: { Authorization: `Bearer ${token}` },
        });
        setSavedJobs(res.data);
      } catch (err) {
        console.error("Failed to fetch saved jobs:", err);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchSavedJobs();
  }, [token]);

  if (loading) return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.navy, fontWeight: 800 }}>
       ARCHIVE SYNCHRONIZATION...
    </div>
  );

  return (
    <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, padding: "40px 5% 100px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />
      
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
         {/* Back Link */}
         <button 
           onClick={() => navigate("/dashboard")}
           style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", color: COLORS.gray, cursor: "pointer", marginBottom: 40, fontWeight: 700 }}
           onMouseOver={(e) => e.currentTarget.style.color = COLORS.navy}
           onMouseOut={(e) => e.currentTarget.style.color = COLORS.gray}
         >
           <FiArrowLeft /> Back to Overview
         </button>

        {/* Header Section */}
        <div style={{ marginBottom: 48 }}>
           <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <FiBookmark style={{ color: "#10b981", fontSize: "1.5rem" }} />
              <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "#10b981", letterSpacing: "1px", textTransform: "uppercase" }}>Archive System</span>
           </div>
           <h1 style={{ fontSize: "2.8rem", fontWeight: 800, margin: 0 }}>Saved Opportunities</h1>
           <p style={{ color: COLORS.gray, fontSize: "1.1rem", marginTop: 8 }}>Archived roles identified for future engagement.</p>
        </div>

        {savedJobs.length === 0 ? (
          <div style={{ background: COLORS.white, borderRadius: 24, padding: "80px 40px", textAlign: "center", border: `1px solid ${COLORS.border}` }}>
             <div style={{ width: 80, height: 80, borderRadius: "50%", background: COLORS.bg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: "2rem", color: COLORS.border }}>
                <FiBookmark />
             </div>
             <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: 12 }}>Archive Empty</h2>
             <p style={{ color: COLORS.gray, maxWidth: 400, margin: "0 auto 32px", fontSize: "1.05rem" }}>
                You haven't bookmarked any professional opportunities yet.
             </p>
             <button onClick={() => navigate("/jobs")} style={{ padding: "14px 28px", background: COLORS.navy, color: "#fff", border: "none", borderRadius: 10, fontWeight: 800, cursor: "pointer" }}>
                Explore Opportunities
             </button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: 30 }}>
            {savedJobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
