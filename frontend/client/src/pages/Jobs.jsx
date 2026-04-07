import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FiSearch, FiMapPin, FiBriefcase, FiFilter } from "react-icons/fi";
import dayjs from "dayjs";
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

export default function Jobs() {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All", "Full-time", "Internship", "Remote", "Design", "Marketing", "Development", "Sales", "Finance", "HR"
  ];

  const getPostedTime = (date) => {
    if (!date) return "";
    const diff = dayjs().diff(dayjs(date), "day");
    if (diff === 0) return "Posted today";
    if (diff === 1) return "Posted yesterday";
    return `Posted ${diff} days ago`;
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const jobsRes = await axios.get("http://localhost:5000/api/jobs");
        const activeJobs = jobsRes.data.filter(
          job => !job.deadline || new Date(job.deadline) >= new Date()
        );
        setJobs(activeJobs);
        
        // Initial filter from URL params
        const qTitle = searchParams.get("title") || "";
        const qLocation = searchParams.get("location") || "";
        setTitle(qTitle);
        setLocation(qLocation);

        let filtered = activeJobs;
        if (qTitle) filtered = filtered.filter(j => j.title.toLowerCase().includes(qTitle.toLowerCase()));
        if (qLocation) filtered = filtered.filter(j => j.location.toLowerCase().includes(qLocation.toLowerCase()));
        setFilteredJobs(filtered);

        if (token) {
          try {
            const savedRes = await axios.get("http://localhost:5000/api/user/saved-jobs", {
              headers: { Authorization: `Bearer ${token}` }
            });
            setSavedJobs(savedRes.data.map(job => job._id));
          } catch (err) { setSavedJobs([]); }
        }
      } catch (err) { console.error(err); }
    };
    fetchJobs();
  }, [token, searchParams]);

  const applyFilters = () => {
    let result = [...jobs];
    if (category !== "All") result = result.filter(job => job.category === category);
    if (title) result = result.filter(job => job.title.toLowerCase().includes(title.toLowerCase()));
    if (company) result = result.filter(job => job.company.toLowerCase().includes(company.toLowerCase()));
    if (location) result = result.filter(job => job.location.toLowerCase().includes(location.toLowerCase()));
    setFilteredJobs(result);
  };

  const toggleSaveJob = async (jobId) => {
    if (!token) { alert("Please login to save jobs"); return; }
    try {
      await axios.put("http://localhost:5000/api/user/save-job", { jobId }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSavedJobs(prev => prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]);
    } catch (err) { console.error(err); }
  };

  return (
    <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 4%" }}>
        
        {/* Page Header */}
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: 12 }}>Open Positions</h1>
          <p style={{ color: COLORS.gray, fontSize: "1.1rem" }}>Browse verified opportunities from global industry leaders.</p>
        </div>

        {/* Search & Filters */}
        <div style={{ 
          background: COLORS.white, 
          padding: 24, 
          borderRadius: 16, 
          boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)", 
          border: `1px solid ${COLORS.border}`,
          marginBottom: 60 
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
            <div style={{ position: "relative" }}>
              <FiSearch style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: COLORS.gray }} />
              <input type="text" placeholder="Job title" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: "100%", padding: "12px 12px 12px 40px", border: `1px solid ${COLORS.border}`, borderRadius: 8, outline: "none", boxSizing: "border-box" }} />
            </div>
            <div style={{ position: "relative" }}>
              <FiBriefcase style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: COLORS.gray }} />
              <input type="text" placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} style={{ width: "100%", padding: "12px 12px 12px 40px", border: `1px solid ${COLORS.border}`, borderRadius: 8, outline: "none", boxSizing: "border-box" }} />
            </div>
            <div style={{ position: "relative" }}>
              <FiMapPin style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: COLORS.gray }} />
              <input type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} style={{ width: "100%", padding: "12px 12px 12px 40px", border: `1px solid ${COLORS.border}`, borderRadius: 8, outline: "none", boxSizing: "border-box" }} />
            </div>
            <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: "100%", padding: 12, border: `1px solid ${COLORS.border}`, borderRadius: 8, outline: "none", background: COLORS.white, color: COLORS.navy }}>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <button onClick={applyFilters} style={{ background: COLORS.navy, color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
               <FiFilter /> Search
            </button>
          </div>
        </div>

        {/* Jobs Feed */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: 30 }}>
          {filteredJobs.length === 0 ? (
            <div style={{ textAlign: "center", gridColumn: "1 / -1", padding: "100px 0" }}>
              <p style={{ color: COLORS.gray, fontSize: "1.2rem" }}>No matching opportunities found.</p>
            </div>
          ) : (
            filteredJobs.map(job => (
              <JobCard 
                key={job._id}
                job={job}
                isSaved={savedJobs.includes(job._id)}
                onToggleSave={() => toggleSaveJob(job._id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

