import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { FaTrash, FaEye, FaPlus, FaBriefcase, FaUsers, FaChartLine, FaChevronRight } from "react-icons/fa";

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

export default function RecruiterDashboard() {
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState({ totalApplications: 0, appliedCount: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.role !== "recruiter") {
      navigate("/");
      return;
    }

    const fetchData = async () => {
      try {
        const [jobsRes, statsRes] = await Promise.all([
          axios.get("http://localhost:5000/api/recruiter/jobs", {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get("http://localhost:5000/api/recruiter/applications/stats", {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);
        setJobs(jobsRes.data);
        setStats(statsRes.data);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token, user, navigate]);

  const deleteJob = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job posting?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/recruiter/jobs/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs(jobs.filter(j => j._id !== jobId));
    } catch (error) {
      alert("Failed to delete job.");
    }
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: COLORS.navy }}>
      Synchronizing Workspace...
    </div>
  );

  return (
    <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, padding: "40px 5% 100px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        
        {/* Dashboard Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60, flexWrap: "wrap", gap: 24 }}>
          <div>
            <h1 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: 12 }}>Manager Dashboard</h1>
            <p style={{ color: COLORS.gray, fontSize: "1.1rem" }}>Welcome back, <strong>{user?.name}</strong>. Managing your top talent pipeline.</p>
          </div>
          <button 
            onClick={() => navigate("/recruiter/post-job")}
            style={{ 
              display: "flex", alignItems: "center", gap: 10, padding: "14px 32px", background: COLORS.navy, color: "#fff", border: "none", borderRadius: 12, fontWeight: 700, cursor: "pointer", transition: "transform 0.2s" 
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            <FaPlus /> Post a New opening
          </button>
        </div>

        {/* Analytical Panel */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, marginBottom: 60 }}>
          <StatCard icon={<FaBriefcase />} label="Active Postings" value={jobs.length} accent={COLORS.accent} />
          <StatCard icon={<FaUsers />} label="Pending Review" value={stats.appliedCount} accent={COLORS.navy} />
          <StatCard icon={<FaChartLine />} label="Total Applicants" value={stats.totalApplications} accent="#10b981" />
        </div>

        {/* Management Table */}
        <div style={{ background: COLORS.white, borderRadius: 24, border: `1px solid ${COLORS.border}`, overflow: "hidden", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" }}>
          {jobs.length === 0 ? (
            <div style={{ padding: "100px 40px", textAlign: "center" }}>
              <p style={{ color: COLORS.gray, fontSize: "1.2rem", marginBottom: 24 }}>Your talent pipeline is currently empty.</p>
              <button 
                onClick={() => navigate("/recruiter/post-job")}
                style={{ color: COLORS.accent, fontWeight: 800, background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem" }}
              >
                Launch your first listing now <FaChevronRight />
              </button>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                  <tr style={{ background: COLORS.lightGray, borderBottom: `1px solid ${COLORS.border}` }}>
                    <th style={{ padding: "20px 24px", color: COLORS.navy, fontSize: "0.85rem", textTransform: "uppercase", fontWeight: 800 }}>Role Details</th>
                    <th style={{ padding: "20px 24px", color: COLORS.navy, fontSize: "0.85rem", textTransform: "uppercase", fontWeight: 800 }}>Location</th>
                    <th style={{ padding: "20px 24px", color: COLORS.navy, fontSize: "0.85rem", textTransform: "uppercase", fontWeight: 800 }}>Posted On</th>
                    <th style={{ padding: "20px 24px", textAlign: "right", color: COLORS.navy, fontSize: "0.85rem", textTransform: "uppercase", fontWeight: 800 }}>Control Panel</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map(job => (
                    <tr key={job._id} style={{ borderBottom: `1px solid ${COLORS.border}`, transition: "background 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = COLORS.bg} onMouseOut={(e) => e.currentTarget.style.background = "transparent"}>
                      <td style={{ padding: "24px" }}>
                        <div style={{ fontWeight: 800, fontSize: "1.1rem", marginBottom: 4 }}>{job.title}</div>
                        <div style={{ color: COLORS.accent, fontSize: "0.85rem", fontWeight: 700 }}>{job.category || "General"}</div>
                      </td>
                      <td style={{ padding: "24px", color: COLORS.gray, fontWeight: 500 }}>{job.location}</td>
                      <td style={{ padding: "24px", color: COLORS.gray, fontSize: "0.9rem" }}>{dayjs(job.createdAt).format("MMM D, YYYY")}</td>
                      <td style={{ padding: "24px", textAlign: "right" }}>
                        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                          <button 
                            onClick={() => navigate(`/recruiter/jobs/${job._id}/applicants`)}
                            style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", background: COLORS.navy, color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}
                            onMouseOver={(e) => e.currentTarget.style.background = "#0c2b5e"}
                            onMouseOut={(e) => e.currentTarget.style.background = COLORS.navy}
                          >
                            <FaEye /> Candidates
                          </button>
                          <button 
                            onClick={() => deleteJob(job._id)}
                            style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", background: "#fef2f2", color: "#ef4444", border: `1px solid #fee2e2`, borderRadius: 8, fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}
                            onMouseOver={(e) => e.currentTarget.style.background = "#fee2e2"}
                            onMouseOut={(e) => e.currentTarget.style.background = "#fef2f2"}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, accent }) {
  return (
    <div style={{ background: COLORS.white, borderRadius: 24, padding: "32px", border: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 24, boxShadow: "0 4px 6px -1px rgba(0,0,0,0.03)" }}>
      <div style={{ width: 64, height: 64, borderRadius: 16, background: `${accent}15`, color: accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", border: `1px solid ${accent}25` }}>
        {icon}
      </div>
      <div>
        <div style={{ color: COLORS.gray, fontSize: "0.9rem", fontWeight: 700, marginBottom: 4, textTransform: "uppercase", letterSpacing: "1px" }}>{label}</div>
        <div style={{ fontSize: "1.8rem", fontWeight: 800 }}>{value}</div>
      </div>
    </div>
  );
}


