import React, { useEffect, useState, useContext, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import { FaPaperPlane, FaArrowLeft, FaUserCircle, FaCircle, FaInfoCircle, FaFileDownload, FaBriefcase, FaCalendarAlt } from "react-icons/fa";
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

export default function ChatPage() {
    const { applicationId } = useParams();
    const { token, user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [application, setApplication] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [appRes, msgRes] = await Promise.all([
                    axios.get(`http://localhost:5000/api/application/${applicationId}`, {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    axios.get(`http://localhost:5000/api/messages/${applicationId}`, {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                ]);
                setApplication(appRes.data);
                setMessages(msgRes.data);
            } catch (err) {
                console.error("CHAT ERROR:", err);
                alert("Unauthorized or discussion not found.");
                navigate("/");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 4000);
        return () => clearInterval(interval);
    }, [applicationId, token, navigate]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        try {
            const res = await axios.post(`http://localhost:5000/api/messages`, 
                { applicationId, text: newMessage },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessages([...messages, res.data]);
            setNewMessage("");
        } catch (err) {
            console.error("SEND ERROR:", err);
            alert(err.response?.data?.message || "Failed to send message");
        }
    };

    if (loading) return <div style={{ background: COLORS.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: COLORS.navy }}>Loading Chat...</div>;

    const recipientName = user?.role === "recruiter" ? application.fullName : (application.jobId?.company || "Recruiter");
    const currentUserId = user?._id || user?.id;

    return (
        <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, display: "flex", flexDirection: "column" }}>
            <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

            {/* Chat Header - WhatsApp style */}
            <header style={{ background: COLORS.navy, padding: "14px 5%", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <button onClick={() => navigate(-1)} style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", fontSize: "1.2rem" }}><FaArrowLeft /></button>
                    <div style={{ width: 42, height: 42, borderRadius: "50%", background: COLORS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem" }}>
                        <FaUserCircle />
                    </div>
                    <div>
                        <h2 style={{ fontSize: "1rem", fontWeight: 700, margin: 0, color: "#fff" }}>{recipientName}</h2>
                        <p style={{ margin: 0, fontSize: "0.7rem", color: "#10b981", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}><FaCircle size={6} /> Online</p>
                    </div>
                </div>
            </header>

            <div style={{ flex: 1, display: "flex", width: "100%", overflow: "hidden" }}>
                
                {/* Sidebar - Job Info */}
                <aside style={{ width: 300, background: COLORS.white, borderRight: `1px solid ${COLORS.border}`, padding: 24, display: "flex", flexDirection: "column", gap: 24, overflowY: "auto" }}>
                    <div>
                        <label style={{ display: "block", fontSize: "0.7rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 12 }}>Job Details</label>
                        <div style={{ padding: 16, background: COLORS.bg, borderRadius: 12, border: `1px solid ${COLORS.border}` }}>
                             <h3 style={{ fontSize: "0.95rem", fontWeight: 800, marginBottom: 6, color: COLORS.navy }}>{application.jobId?.title}</h3>
                             <p style={{ fontSize: "0.8rem", color: COLORS.accent, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}><FaBriefcase /> {application.jobId?.company}</p>
                             <p style={{ fontSize: "0.75rem", color: COLORS.gray, display: "flex", alignItems: "center", gap: 6 }}><FaCalendarAlt /> Applied: {new Date(application.appliedAt).toLocaleDateString()}</p>
                        </div>
                    </div>
                    
                    {user?.role === "recruiter" && application.resume && (
                        <div>
                            <label style={{ display: "block", fontSize: "0.7rem", fontWeight: 800, textTransform: "uppercase", color: COLORS.gray, marginBottom: 12 }}>Resume</label>
                            <a href={`http://localhost:5000${application.resume}`} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 16px", background: COLORS.navy, color: "#fff", textDecoration: "none", borderRadius: 8, fontWeight: 700, fontSize: "0.85rem" }}>
                                <FaFileDownload /> Download Resume
                            </a>
                        </div>
                    )}
                </aside>

                {/* Main Chat Area */}
                <main style={{ flex: 1, display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
                    
                    <div style={{ flex: 1, overflowY: "auto", padding: "24px 40px", display: "flex", flexDirection: "column", gap: 8 }}>
                        {messages.length === 0 ? (
                            <div style={{ textAlign: "center", padding: 60, color: COLORS.gray }}>
                                <div style={{ background: COLORS.lightGray, display: "inline-block", padding: "12px 24px", borderRadius: 12, fontSize: "0.85rem", color: COLORS.gray, border: `1px solid ${COLORS.border}` }}>
                                    Start the conversation by sending a message below.
                                </div>
                            </div>
                        ) : (
                            messages.map((msg, idx) => {
                                const isMine = msg.senderId === currentUserId || msg.senderId?._id === currentUserId;
                                return (
                                    <div key={msg._id || idx} style={{ display: "flex", justifyContent: isMine ? "flex-end" : "flex-start" }}>
                                        <div style={{ 
                                            maxWidth: "65%", 
                                            padding: "10px 16px 8px", 
                                            borderRadius: isMine ? "16px 4px 16px 16px" : "4px 16px 16px 16px", 
                                            background: isMine ? COLORS.navy : COLORS.lightGray, 
                                            color: isMine ? "#fff" : COLORS.navy,
                                            boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
                                            position: "relative"
                                        }}>
                                            <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.6, wordBreak: "break-word" }}>{msg.text}</p>
                                            <span style={{ display: "block", textAlign: "right", fontSize: "0.65rem", color: isMine ? "rgba(255,255,255,0.6)" : COLORS.gray, marginTop: 4, fontWeight: 500 }}>
                                                {dayjs(msg.createdAt).format("h:mm A")}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                        <div ref={chatEndRef} />
                    </div>

                    {/* Message Input - WhatsApp style */}
                    <div style={{ padding: "14px 24px 18px", background: COLORS.lightGray, borderTop: `1px solid ${COLORS.border}` }}>
                        <form onSubmit={handleSendMessage} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                            <input 
                                type="text" 
                                value={newMessage} 
                                onChange={(e) => setNewMessage(e.target.value)} 
                                placeholder="Type a message..." 
                                style={{ flex: 1, background: "#fff", border: `1px solid ${COLORS.border}`, outline: "none", fontSize: "0.95rem", fontWeight: 400, color: COLORS.navy, padding: "12px 20px", borderRadius: 24 }}
                            />
                            <button type="submit" style={{ width: 48, height: 48, borderRadius: "50%", background: COLORS.navy, color: "#fff", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", transition: "transform 0.2s" }} onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.1)"} onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}>
                                <FaPaperPlane />
                            </button>
                        </form>
                    </div>

                </main>

            </div>
        </div>
    );
}


