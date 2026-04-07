import { FiMapPin, FiCalendar, FiArrowRight } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

const JobCard = ({ job }) => {
  const navigate = useNavigate();
  const isExpired = new Date(job.deadline) < new Date();
  if (isExpired) return null;

  const COLORS = {
    navy: "#0A1F44",
    accent: "#3B82F6",
    gray: "#64748B",
    border: "#E2E8F0",
    bg: "#F8FAFC",
  };

  return (
    <div 
      onClick={() => navigate(`/jobs/${job._id}`)}
      style={{ 
        background: "#fff", 
        borderRadius: 20, 
        padding: 32, 
        border: `1px solid ${COLORS.border}`, 
        boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02)",
        transition: "all 0.3s ease",
        fontFamily: "'Outfit', sans-serif",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        boxSizing: "border-box",
        cursor: "pointer"
      }} 
      onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.borderColor = COLORS.accent; e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.05)"; }} 
      onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.boxShadow = "0 4px 6px -1px rgba(0,0,0,0.02)"; }}
    >
      
      <div style={{ display: "flex", gap: 20, alignItems: "flex-start", marginBottom: 24 }}>
        <div style={{ width: 64, height: 64, borderRadius: 14, background: COLORS.bg, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${COLORS.border}`, flexShrink: 0, overflow: "hidden" }}>
           <img
             src={job.companyLogo?.startsWith('/uploads') ? `http://localhost:5000${job.companyLogo}` : (job.companyLogo || "https://via.placeholder.com/70")}
             alt={job.company}
             style={{ width: "100%", height: "100%", objectFit: "contain", padding: 8 }}
           />
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: 0, fontSize: "1.25rem", fontWeight: 800, color: COLORS.navy, lineHeight: 1.2 }}>{job.title}</h3>
          <p style={{ margin: "4px 0 0", color: COLORS.accent, fontWeight: 700, fontSize: "0.9rem" }}>{job.company}</p>
        </div>
      </div>

      <p style={{ color: COLORS.gray, fontSize: "0.95rem", lineHeight: 1.6, marginBottom: 24, flex: 1 }}>
        {job.description?.length > 120 ? job.description.substring(0, 120) + "..." : job.description}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginBottom: 24, padding: "16px 0", borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: COLORS.navy, fontSize: "0.85rem", fontWeight: 600 }}>
           <FiMapPin style={{ color: COLORS.accent }} /> {job.location}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: COLORS.navy, fontSize: "0.85rem", fontWeight: 800 }}>
           <span style={{ color: COLORS.accent }}>$</span> {job.salary}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.8rem", color: "#ef4444", fontWeight: 700 }}>
           <FiCalendar /> {new Date(job.deadline).toLocaleDateString()}
        </div>
        <Link
          to={`/jobs/${job._id}`}
          onClick={(e) => e.stopPropagation()}
          style={{ 
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: COLORS.accent,
            textDecoration: "none",
            fontWeight: 800,
            fontSize: "0.9rem"
          }}
        >
          Details <FiArrowRight />
        </Link>
      </div>
    </div>
  );
};

export default JobCard;

