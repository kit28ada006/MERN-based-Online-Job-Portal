import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import {
  FaRegBookmark,
  FaBookmark,
  FaArrowLeft,
  FaMapMarkerAlt,
  FaBriefcase,
  FaCalendarAlt,
  FaBuilding,
  FaChevronRight
} from "react-icons/fa";
import dayjs from "dayjs";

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

export default function JobDetails() {
  const { id } = useParams();
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [saved, setSaved] = useState(false);
  const [similarJobs, setSimilarJobs] = useState([]);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const resJob = await axios.get(`http://localhost:5000/api/jobs/${id}`);
        setJob(resJob.data);

        if (token) {
          const resSaved = await axios.get("http://localhost:5000/api/user/saved-jobs", {
            headers: { Authorization: `Bearer ${token}` }
          });
          setSaved(resSaved.data.some(j => j._id === id));
        }

        const allJobs = await axios.get("http://localhost:5000/api/jobs");
        const similar = allJobs.data.filter(j => j._id !== id && j.category === resJob.data.category);
        setSimilarJobs(similar.slice(0, 3));
      } catch (err) { console.error(err); }
    };
    fetchJob();
  }, [id, token]);

  const toggleSaveJob = async () => {
    if (!token) return;
    try {
      await axios.put("http://localhost:5000/api/user/save-job", { jobId: id }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSaved(prev => !prev);
    } catch (err) { console.error(err); }
  };

  if (!job) return <div style={{ minHeight: "100vh", background: COLORS.bg, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.navy }}>Wait... Synchronizing details</div>;

  return (
    <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, padding: "40px 5% 100px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        
        {/* Back Navigation */}
        <button 
          onClick={() => navigate(-1)}
          style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", color: COLORS.gray, cursor: "pointer", transition: "color 0.2s", marginBottom: 40, fontWeight: 700 }}
          onMouseOver={(e) => e.currentTarget.style.color = COLORS.navy}
          onMouseOut={(e) => e.currentTarget.style.color = COLORS.gray}
        >
          <FaArrowLeft /> View all opportunities
        </button>

        {/* Main Job Structure */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 40 }}>
           
           {/* Detailed Information (Left) */}
           <div style={{ flex: 2 }}>
              <div style={{ background: COLORS.white, borderRadius: 24, padding: 48, border: `1px solid ${COLORS.border}`, boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)", marginBottom: 40 }}>
                 
                 {/* Header Section */}
                 <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 40 }}>
                    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                       <div style={{ width: 80, height: 80, borderRadius: 16, background: COLORS.lightGray, border: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.8rem", fontWeight: 800, color: COLORS.navy }}>{job.company[0]}</div>
                       <div>
                          <h1 style={{ fontSize: "2.2rem", fontWeight: 800, marginBottom: 8 }}>{job.title}</h1>
                          <p style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "1.1rem", color: COLORS.accent, fontWeight: 700 }}>
                            <FaBuilding /> {job.company}
                          </p>
                       </div>
                    </div>
                    {token && user?.role === "user" && (
                       <button onClick={toggleSaveJob} style={{ background: "none", border: "none", fontSize: "1.6rem", color: saved ? COLORS.accent : COLORS.gray, cursor: "pointer" }}>
                          {saved ? <FaBookmark /> : <FaRegBookmark />}
                       </button>
                    )}
                 </div>

                 {/* Metadata Grid */}
                 <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 24, padding: "24px 0", borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}`, marginBottom: 40 }}>
                    <div>
                       <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 4 }}>Location</label>
                       <p style={{ fontWeight: 700, fontSize: "1rem" }}><FaMapMarkerAlt style={{ color: COLORS.accent }} /> {job.location}</p>
                    </div>
                    <div>
                       <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 4 }}>Engagement</label>
                       <p style={{ fontWeight: 700, fontSize: "1rem" }}><FaBriefcase style={{ color: COLORS.accent }} /> {job.jobType || "Full-time"}</p>
                    </div>
                    <div>
                       <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 4 }}>Deadline</label>
                       <p style={{ fontWeight: 700, fontSize: "1rem" }}><FaCalendarAlt style={{ color: COLORS.accent }} /> {job.deadline ? dayjs(job.deadline).format("DD MMM YYYY") : "Rolling Basis"}</p>
                    </div>
                 </div>

                 {/* Role Narrative */}
                 <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: 20 }}>Role Narrative</h2>
                 <p style={{ lineHeight: 1.8, fontSize: "1.1rem", color: COLORS.gray, whiteSpace: "pre-line", marginBottom: 40 }}>{job.description}</p>

                 {job.qualification && (
                   <>
                     <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: 20 }}>Qualifications</h2>
                     <p style={{ lineHeight: 1.8, fontSize: "1.1rem", color: COLORS.gray }}>{job.qualification}</p>
                   </>
                 )}
              </div>
           </div>

           {/* Action Panel (Right Sidebar) */}
           <div style={{ flex: 1 }}>
              <div style={{ background: COLORS.white, borderRadius: 24, padding: 32, border: `1px solid ${COLORS.border}`, boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)", position: "sticky", top: 120 }}>
                 <div style={{ marginBottom: 32 }}>
                    <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 4 }}>Proposed Compensation</label>
                    <p style={{ fontSize: "1.8rem", fontWeight: 800, color: COLORS.navy }}>{job.salary || "Negotiable"}</p>
                 </div>

                 {(!user || user.role === "user") ? (
                   <button
                     onClick={() => navigate(`/jobs/${id}/apply`)}
                     style={{ width: "100%", padding: 18, background: COLORS.navy, color: "#fff", border: "none", borderRadius: 12, fontWeight: 800, fontSize: "1.1rem", cursor: "pointer", transition: "transform 0.2s" }}
                     onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.background = "#0c2b5e"; }}
                     onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.background = COLORS.navy; }}
                   >
                     Submit Application
                   </button>
                 ) : (
                   <p style={{ textAlign: "center", color: COLORS.gray, fontSize: "0.9rem", fontWeight: 700, padding: 16, background: COLORS.lightGray, borderRadius: 12 }}>
                     Viewing as {user?.role}
                   </p>
                 )}

                 <p style={{ textAlign: "center", color: COLORS.gray, fontSize: "0.85rem", marginTop: 24 }}>
                   Managed via **JobPortal** verified network.
                 </p>
              </div>

              {/* Similar Jobs Quick Link */}
              {similarJobs.length > 0 && (
                <div style={{ marginTop: 40 }}>
                   <h3 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: 24, color: COLORS.navy }}>Similar Opportunities</h3>
                   <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      {similarJobs.map(sim => (
                        <div key={sim._id} onClick={() => navigate(`/jobs/${sim._id}`)} style={{ padding: 20, background: COLORS.white, borderRadius: 16, border: `1px solid ${COLORS.border}`, cursor: "pointer", transition: "all 0.2s" }} onMouseOver={(e) => { e.currentTarget.style.borderColor = COLORS.accent; e.currentTarget.style.transform = "translateX(5px)"; }} onMouseOut={(e) => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "translateX(0)"; }}>
                           <h4 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: 4, display: "flex", justifyContent: "space-between" }}>{sim.title} <FaChevronRight /></h4>
                           <p style={{ fontSize: "0.85rem", color: COLORS.gray }}>{sim.company} • {sim.location}</p>
                        </div>
                      ))}
                   </div>
                </div>
              )}
           </div>

        </div>
      </div>
    </div>
  );
}
