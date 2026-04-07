import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { FaUsers, FaBriefcase, FaShieldAlt, FaUserShield, FaTrashAlt, FaCheckCircle, FaExclamationTriangle, FaSearch } from "react-icons/fa";

// -- Corporate Design Tokens ----------------------------------------------
const COLORS = {
  navy: "#0A1F44", 
  white: "#FFFFFF",
  accent: "#3B82F6", // Light Blue
  gray: "#64748B",
  lightGray: "#F1F5F9",
  border: "#E2E8F0",
  bg: "#F8FAFC",
};

export default function AdminDashboard() {
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.role !== "admin") {
      navigate("/");
    }
  }, [user, navigate]);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const endpoint = activeTab === "users" ? "admin/users" : "admin/jobs";
      const res = await axios.get(`http://localhost:5000/api/${endpoint}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (activeTab === "users") setUsers(res.data);
      else setJobs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleBlockStatus = async (userId, currentStatus) => {
    if (!window.confirm(`Are you sure you want to ${currentStatus ? "unblock" : "block"} this user?`)) return;
    try {
      await axios.put(`http://localhost:5000/api/admin/users/${userId}/block`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(users.map(u => u._id === userId ? { ...u, isBlocked: !currentStatus } : u));
    } catch (err) { alert("Action failed."); }
  };

  const toggleApproveStatus = async (userId, currentStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/users/${userId}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(users.map(u => u._id === userId ? { ...u, isApproved: !currentStatus } : u));
    } catch (err) { alert("Action failed."); }
  };

  const deleteJob = async (jobId) => {
    if (!window.confirm("Permanently remove this listing from the network?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/jobs/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs(jobs.filter(j => j._id !== jobId));
    } catch (err) { alert("Deletion failed."); }
  };

  return (
    <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, padding: "40px 5% 100px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        
        {/* Admin Master Header */}
        <div style={{ marginBottom: 60, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}>
           <div>
              <h1 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: 12 }}>Admin Dashboard</h1>
              <p style={{ color: COLORS.gray, fontSize: "1.1rem" }}>Management console for the JobPortal network.</p>
           </div>
           <div style={{ display: "flex", gap: 12, padding: "12px 24px", background: COLORS.navy, color: "#fff", borderRadius: 12, fontWeight: 800, fontSize: "0.9rem", alignItems: "center" }}>
              <FaShieldAlt style={{ color: COLORS.accent }} /> ADMIN ACCESS ACTIVE
           </div>
        </div>

        {/* Console Navigation */}
        <div style={{ display: "flex", gap: 8, marginBottom: 40, background: COLORS.white, padding: 8, borderRadius: 16, border: `1px solid ${COLORS.border}`, width: "fit-content" }}>
           <TabButton active={activeTab === "users"} onClick={() => setActiveTab("users")} label="User Management" icon={<FaUsers/>} />
           <TabButton active={activeTab === "jobs"} onClick={() => setActiveTab("jobs")} label="Job Management" icon={<FaBriefcase/>} />
        </div>

        {loading ? (
          <div style={{ padding: "100px 0", textAlign: "center", color: COLORS.gray, fontWeight: 700 }}>Synchronizing data...</div>
        ) : (
          <div style={{ background: COLORS.white, borderRadius: 24, border: `1px solid ${COLORS.border}`, overflow: "hidden", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" }}>
            
            {activeTab === "users" && (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                   <thead>
                      <tr style={{ background: COLORS.lightGray, borderBottom: `1px solid ${COLORS.border}` }}>
                         <th style={TH_STYLE}>User Details</th>
                         <th style={TH_STYLE}>User Role</th>
                         <th style={TH_STYLE}>Status</th>
                         <th style={{ ...TH_STYLE, textAlign: "right" }}>Actions</th>
                      </tr>
                   </thead>
                   <tbody>
                      {users.length === 0 ? (
                        <tr><td colSpan="4" style={{ padding: 60, textAlign: "center", color: COLORS.gray }}>No users found.</td></tr>
                      ) : users.map(u => (
                        <tr key={u._id} style={{ borderBottom: `1px solid ${COLORS.border}`, transition: "background 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = COLORS.bg} onMouseOut={(e) => e.currentTarget.style.background = "transparent"}>
                           <td style={TD_STYLE}>
                              <div style={{ fontWeight: 800, fontSize: "1.05rem" }}>{u.name}</div>
                              <div style={{ fontSize: "0.85rem", color: COLORS.gray }}>{u.email}</div>
                              <div style={{ fontSize: "0.75rem", color: COLORS.border, marginTop: 4, fontWeight: 800 }}>JOINED {dayjs(u.createdAt).format("MMM YYYY")}</div>
                           </td>
                           <td style={TD_STYLE}>
                              <span style={{ padding: "4px 12px", background: u.role === "recruiter" ? "#F5F3FF" : "#EFF6FF", color: u.role === "recruiter" ? "#7C3AED" : COLORS.accent, borderRadius: 50, fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase" }}>{u.role}</span>
                           </td>
                           <td style={TD_STYLE}>
                              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                 <Badge type={u.isBlocked ? "danger" : "success"}>{u.isBlocked ? "BLOCKED" : "ACTIVE"}</Badge>
                                 {u.role === "recruiter" && (
                                   <Badge type={u.isApproved ? "info" : "warning"}>{u.isApproved ? "APPROVED" : "PENDING"}</Badge>
                                 )}
                              </div>
                           </td>
                           <td style={{ ...TD_STYLE, textAlign: "right" }}>
                              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                                 {u.role === "recruiter" && (
                                   <ActionButton 
                                     onClick={() => toggleApproveStatus(u._id, u.isApproved)} 
                                     label={u.isApproved ? "Revoke" : "Verify"} 
                                     primary={!u.isApproved} 
                                   />
                                 )}
                                 <ActionButton 
                                   onClick={() => toggleBlockStatus(u._id, u.isBlocked)} 
                                   label={u.isBlocked ? "Unblock" : "Block"} 
                                   danger={!u.isBlocked} 
                                 />
                              </div>
                           </td>
                        </tr>
                      ))}
                   </tbody>
                </table>
              </div>
            )}

            {activeTab === "jobs" && (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                   <thead>
                      <tr style={{ background: COLORS.lightGray, borderBottom: `1px solid ${COLORS.border}` }}>
                         <th style={TH_STYLE}>Listing Specifications</th>
                         <th style={TH_STYLE}>Origin (Recruiter)</th>
                         <th style={TH_STYLE}>Timeline</th>
                         <th style={{ ...TH_STYLE, textAlign: "right" }}>Moderation</th>
                      </tr>
                   </thead>
                   <tbody>
                      {jobs.length === 0 ? (
                        <tr><td colSpan="4" style={{ padding: 60, textAlign: "center", color: COLORS.gray }}>No active listings identified.</td></tr>
                      ) : jobs.map(j => (
                        <tr key={j._id} style={{ borderBottom: `1px solid ${COLORS.border}`, transition: "background 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = COLORS.bg} onMouseOut={(e) => e.currentTarget.style.background = "transparent"}>
                           <td style={TD_STYLE}>
                              <div style={{ fontWeight: 800, fontSize: "1.05rem", color: COLORS.navy }}>{j.title}</div>
                              <div style={{ fontSize: "0.9rem", color: COLORS.accent, fontWeight: 700 }}>{j.company}</div>
                              <div style={{ fontSize: "0.8rem", color: COLORS.gray }}>{j.location} • {j.jobType}</div>
                           </td>
                           <td style={TD_STYLE}>
                              <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{j.createdBy?.name || "Independent"}</div>
                              <div style={{ fontSize: "0.8rem", color: COLORS.gray }}>{j.createdBy?.email}</div>
                           </td>
                           <td style={TD_STYLE}>
                              <div style={{ fontSize: "0.85rem", color: COLORS.gray }}>INIT: {dayjs(j.createdAt).format("MMM D, YY")}</div>
                              <div style={{ fontSize: "0.85rem", color: j.deadline ? COLORS.navy : COLORS.border, fontWeight: 700 }}>DEADLINE: {j.deadline ? dayjs(j.deadline).format("MMM D, YY") : "OPEN"}</div>
                           </td>
                           <td style={{ ...TD_STYLE, textAlign: "right" }}>
                              <button onClick={() => deleteJob(j._id)} style={{ padding: "10px 20px", background: "#fef2f2", color: "#ef4444", border: "1px solid #fee2e2", borderRadius: 8, fontWeight: 800, cursor: "pointer", transition: "all 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = "#fee2e2"} onMouseOut={(e) => e.currentTarget.style.background = "#fef2f2"}>
                                 <FaTrashAlt /> DELETE JOB
                              </button>
                           </td>
                        </tr>
                      ))}
                   </tbody>
                </table>
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
}

const TH_STYLE = { padding: "24px", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, letterSpacing: "1px" };
const TD_STYLE = { padding: "24px" };

function TabButton({ active, onClick, label, icon }) {
  return (
    <button onClick={onClick} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 24px", background: active ? COLORS.navy : "transparent", color: active ? "#fff" : COLORS.gray, border: "none", borderRadius: 10, fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", transition: "all 0.2s" }}>
       {icon} {label}
    </button>
  );
}

function ActionButton({ onClick, label, primary, danger }) {
  const bg = primary ? COLORS.navy : danger ? "#fef2f2" : COLORS.lightGray;
  const tc = primary ? "#fff" : danger ? "#ef4444" : COLORS.navy;
  const bd = primary ? "none" : danger ? "none" : `1px solid ${COLORS.border}`;
  return (
    <button onClick={onClick} style={{ padding: "8px 16px", background: bg, color: tc, border: bd, borderRadius: 8, fontSize: "0.8rem", fontWeight: 800, cursor: "pointer", transition: "all 0.2s" }}>
       {label}
    </button>
  );
}

function Badge({ children, type }) {
  const bg = type === "success" ? "#F0FDF4" : type === "danger" ? "#FEF2F2" : type === "info" ? "#EFF6FF" : "#FFFBEB";
  const tc = type === "success" ? "#16A34A" : type === "danger" ? "#EF4444" : type === "info" ? COLORS.accent : "#D97706";
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", background: bg, color: tc, borderRadius: 6, fontSize: "0.7rem", fontWeight: 800, border: `1px solid ${tc}30` }}>
       {children}
    </div>
  );
}



