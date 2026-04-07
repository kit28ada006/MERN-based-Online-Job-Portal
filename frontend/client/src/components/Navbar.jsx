import { Link, useNavigate, useLocation } from "react-router-dom";
import { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { FiBell, FiEdit, FiUser, FiLock, FiLogOut, FiPlus, FiBriefcase, FiGrid, FiMail } from "react-icons/fi";
import axios from "axios";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

// ── Corporate Design Tokens ──────────────────────────────────────────────
const COLORS = {
  navy: "#0A1F44", 
  white: "#FFFFFF",
  accent: "#3B82F6", // Light Blue
  gray: "#64748B",
  border: "#E2E8F0",
  bg: "#F8FAFC",
};

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { token, user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    setOpen(false);
    setNotificationsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    let intervalId;
    if (token) {
      const fetchNotifications = async () => {
        try {
          const res = await axios.get("http://localhost:5000/api/notifications", {
             headers: { Authorization: `Bearer ${token}` }
          });
          setNotifications(res.data);
        } catch (err) {
          console.error("Failed to fetch notifications", err);
        }
      };
      fetchNotifications();
      intervalId = setInterval(fetchNotifications, 5000);
    }
    return () => clearInterval(intervalId);
  }, [token]);

  const handleNotificationClick = async (notif) => {
    try {
      // Delete the notification after clicking
      await axios.delete(`http://localhost:5000/api/notifications/${notif._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Remove from local state
      setNotifications(prev => prev.filter(n => n._id !== notif._id));
      setNotificationsOpen(false);
      if (notif.applicationId) navigate(`/chat/${notif.applicationId}`);
    } catch (err) { console.error(err); }
  };

  const handleLogout = () => { logout(); navigate("/login"); };

  const firstLetter = user?.name?.charAt(0).toUpperCase() || "U";

  return (
    <>
      <style>{`
        .corporate-navbar {
          background: ${COLORS.white};
          box-shadow: 0 1px 10px rgba(0, 0, 0, 0.05);
          border-bottom: 1px solid ${COLORS.border};
          transition: all 0.3s ease;
          position: sticky;
          top: 0;
          z-index: 1000;
          font-family: 'Outfit', sans-serif;
        }
        .nav-logo-corp {
          font-size: 1.6rem;
          font-weight: 800;
          color: ${COLORS.navy};
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .nav-link-corp {
          color: ${COLORS.navy};
          text-decoration: none;
          font-weight: 600;
          font-size: 1rem;
          transition: all 0.2s ease;
          opacity: 0.8;
          position: relative;
        }
        .nav-link-corp:hover {
          opacity: 1;
          color: ${COLORS.accent};
        }
        /* Mobile handling simple logic */
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
        }

        .nav-avatar-corp {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: ${COLORS.navy};
          color: ${COLORS.white};
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .nav-avatar-corp:hover { transform: scale(1.05); }

        .nav-btn-filled-accent {
          background: ${COLORS.accent};
          color: #fff;
          padding: 10px 28px;
          border-radius: 10px;
          text-decoration: none;
          font-weight: 800;
          font-size: 0.95rem;
          transition: all 0.2s;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .nav-btn-filled-accent:hover { 
          background: #2563EB; 
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.25);
        }

        .nav-btn-outline-corp {
          border: 2px solid ${COLORS.navy};
          color: ${COLORS.navy};
          padding: 10px 28px;
          border-radius: 10px;
          text-decoration: none;
          font-weight: 800;
          font-size: 0.95rem;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .nav-btn-outline-corp:hover {
          background: ${COLORS.navy};
          color: #fff;
          transform: translateY(-2px);
        }

        .nav-dropdown-corp {
          position: absolute;
          right: 0;
          top: calc(100% + 12px);
          width: 260px;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.1);
          border: 1px solid ${COLORS.border};
          z-index: 1000;
          overflow: hidden;
          animation: slideDown 0.2s ease-out;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .nav-drop-item-corp {
          width: 100%;
          padding: 12px 16px;
          text-align: left;
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 12px;
          color: ${COLORS.navy};
          font-size: 0.9rem;
          font-weight: 500;
          transition: background 0.2s;
        }
        .nav-drop-item-corp:hover { background: ${COLORS.bg}; color: ${COLORS.accent}; }
        .unread-badge-corp {
          min-width: 16px;
          height: 16px;
          padding: 2px;
          background: ${COLORS.accent};
          color: #fff;
          border-radius: 50%;
          font-size: 0.6rem;
          display: flex;
          align-items: center;
          justify-content: center;
          position: absolute;
          top: -4px;
          right: -4px;
        }
      `}</style>

      <nav className="corporate-navbar" style={{ padding: "16px 5%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        
        {/* Left: Logo */}
        <Link to="/" className="nav-logo-corp">
           JobPortal
        </Link>

        {!token && (
          <div className="nav-links-desktop" style={{ display: "flex", gap: 36, alignItems: "center" }}>
            <Link to="/" className="nav-link-corp">Home</Link>
            <Link to="/jobs" className="nav-link-corp">Jobs</Link>
            <Link to="/about-us" className="nav-link-corp">About Us</Link>
            <a href="#contact" className="nav-link-corp" onClick={(e) => {
               e.preventDefault();
               const footer = document.querySelector('footer');
               if (footer) footer.scrollIntoView({ behavior: 'smooth' });
            }}>Contact</a>
          </div>
        )}

        {/* Right: Auth Actions */}
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          {token ? (
            <>
              {/* Notification Bell */}
              <div ref={notifRef} style={{ position: "relative" }}>
                 <div onClick={() => setNotificationsOpen(!notificationsOpen)} style={{ cursor: "pointer", color: COLORS.navy, opacity: 0.7, padding: 8, borderRadius: "50%" }}>
                    <FiBell size={22} />
                    {unreadCount > 0 && <span className="unread-badge-corp">{unreadCount}</span>}
                 </div>
                 {notificationsOpen && (
                   <div className="nav-dropdown-corp" style={{ width: 340 }}>
                      <div style={{ padding: "18px 20px", fontWeight: 800, borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", background: COLORS.bg }}>
                         <span>Notifications</span>
                         {unreadCount > 0 && <span style={{ color: COLORS.accent, fontSize: "0.75rem" }}>{unreadCount} New</span>}
                      </div>
                      <div style={{ maxHeight: 350, overflowY: "auto" }}>
                         {notifications.length === 0 ? <p style={{ padding: 32, textAlign: "center", color: COLORS.gray, fontSize: "0.9rem" }}>No new updates.</p> : 
                           notifications.map(n => (
                             <div key={n._id} onClick={() => handleNotificationClick(n)} style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}`, cursor: "pointer", background: n.isRead ? "transparent" : "#EFF6FF", transition: "background 0.2s" }}>
                                <p style={{ margin: "0 0 6px", fontSize: "0.88rem", color: COLORS.navy, fontWeight: n.isRead ? 500 : 800, lineHeight: 1.4 }}>{n.message}</p>
                                <span style={{ fontSize: "0.75rem", color: COLORS.gray, fontWeight: 600 }}>{dayjs(n.createdAt).fromNow()}</span>
                             </div>
                           ))
                         }
                      </div>
                   </div>
                 )}
              </div>

              {/* User Avatar Dropdown */}
              <div style={{ position: "relative" }}>
                <div className="nav-avatar-corp" onClick={() => setOpen(!open)}>{firstLetter}</div>
                {open && (
                  <div className="nav-dropdown-corp">
                    <div style={{ padding: "20px", background: COLORS.bg, borderBottom: `1px solid ${COLORS.border}` }}>
                       <p style={{ margin: 0, fontWeight: 800, color: COLORS.navy, fontSize: "1rem" }}>{user?.name}</p>
                       <p style={{ margin: "4px 0 0", fontSize: "0.8rem", color: COLORS.gray, fontWeight: 600 }}>{user?.email.toLowerCase()}</p>
                       <div style={{ marginTop: 10 }}>
                          <span style={{ padding: "2px 8px", background: COLORS.accent, color: "#fff", borderRadius: 4, fontSize: "0.65rem", fontWeight: 900, textTransform: "uppercase" }}>{user?.role}</span>
                       </div>
                    </div>
                    
                    <div style={{ padding: "8px 0" }}>
                       <button className="nav-drop-item-corp" onClick={() => navigate("/my-profile")}><FiUser size={18} /> My Profile</button>
                       {user?.role === "recruiter" ? (
                         <>
                           <button className="nav-drop-item-corp" onClick={() => navigate("/recruiter/dashboard")}><FiGrid size={18} /> Recruiter Dashboard</button>
                           <button className="nav-drop-item-corp" onClick={() => navigate("/recruiter/post-job")}><FiPlus size={18} /> Post Job</button>
                         </>
                       ) : user?.role === "admin" ? (
                         <>
                           <button className="nav-drop-item-corp" onClick={() => navigate("/jobs")}><FiBriefcase size={18} /> Browse Jobs</button>
                         </>
                       ) : (
                         <>
                           <button className="nav-drop-item-corp" onClick={() => navigate("/jobs")}><FiBriefcase size={18} /> Browse Jobs</button>
                           <button className="nav-drop-item-corp" onClick={() => navigate("/applied-jobs")}><FiMail size={18} /> Applied Jobs</button>
                         </>
                       )}
                       <button className="nav-drop-item-corp" onClick={() => navigate("/change-password")}><FiLock size={18} /> Change Password</button>
                       <hr style={{ border: "none", borderTop: `1px solid ${COLORS.border}`, margin: "8px 0" }} />
                       <button className="nav-drop-item-corp" style={{ color: "#ef4444", fontWeight: 700 }} onClick={handleLogout}><FiLogOut size={18} /> Logout</button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-btn-outline-corp">Login</Link>
              <Link to="/register/user" className="nav-btn-filled-accent">Register</Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
}


