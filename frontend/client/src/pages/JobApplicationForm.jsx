import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { FaArrowLeft, FaCheckCircle, FaCloudUploadAlt, FaPaperPlane } from "react-icons/fa";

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

export default function JobApplicationForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { token } = useContext(AuthContext);

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        experience: "",
        skills: "",
        coverLetter: "",
    });

    const [resumeFile, setResumeFile] = useState(null);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/jobs/${id}`);
                setJob(res.data);
            } catch (err) {
                console.error("Failed to fetch job:", err);
                navigate("/jobs");
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const allowedTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
            if (!allowedTypes.includes(file.type)) {
                setErrors({ ...errors, resume: "Only PDF and DOC/DOCX files are allowed" });
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                setErrors({ ...errors, resume: "File size must be less than 5MB" });
                return;
            }
            setResumeFile(file);
            setErrors({ ...errors, resume: "" });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
        if (!formData.email.trim()) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
        if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setSubmitting(true);

        const API_BASE_URL = "http://localhost:5000";

        try {
            let uploadedResumePath = "";
            if (resumeFile) {
                const formDataFile = new FormData();
                formDataFile.append("resume", resumeFile);
                const uploadRes = await axios.post(`${API_BASE_URL}/api/upload/upload-resume`, formDataFile, {
                    headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" }
                });
                uploadedResumePath = uploadRes.data.filePath;
            }

            const applicationData = { jobId: id, ...formData, resume: uploadedResumePath };
            await axios.post(`${API_BASE_URL}/api/user/apply-job`, applicationData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setShowSuccess(true);
        } catch (err) {
            console.error("APPLICATION ERROR:", err);
            const errorMsg = err.response?.data?.message || err.message || "Failed to submit application";
            alert(`Error: ${errorMsg}`);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div style={{ background: COLORS.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: COLORS.navy }}>Loading Application Workspace...</div>;

    if (showSuccess) {
        return (
            <div style={{ minHeight: "100vh", background: COLORS.bg, fontFamily: "'Outfit', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
                <style>
                    {`
                    @keyframes bounceIn {
                        0% { transform: scale(0.3); opacity: 0; }
                        50% { transform: scale(1.05); opacity: 1; }
                        70% { transform: scale(0.9); }
                        100% { transform: scale(1); }
                    }
                    .animate-success {
                        animation: bounceIn 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55) both;
                    }
                    `}
                </style>
                <div style={{ background: COLORS.white, borderRadius: 24, padding: 60, maxWidth: 500, width: "100%", textAlign: "center", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.05)", border: `1px solid ${COLORS.border}` }}>
                    <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
                        <div className="animate-success" style={{ fontSize: "5rem", color: "#10b981", background: "#ecfdf5", width: 120, height: 120, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 20px rgba(16, 185, 129, 0.1)" }}>
                           <FaCheckCircle />
                        </div>
                    </div>
                    <h1 style={{ color: COLORS.navy, fontSize: "2.2rem", fontWeight: 800, marginBottom: 16 }}>Successfully Applied!</h1>
                    <p style={{ color: COLORS.gray, fontSize: "1.1rem", marginBottom: 40, lineHeight: 1.6 }}>
                        Your application for <strong>{job.company}</strong> has been received. The hiring manager has been notified of your interest.
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        <button onClick={() => navigate("/jobs")} style={{ width: "100%", padding: 18, background: COLORS.navy, color: "#fff", borderRadius: 12, border: "none", fontWeight: 800, cursor: "pointer", transition: "transform 0.2s" }} onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-4px)"} onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}>Browse More Roles</button>
                        <button onClick={() => navigate("/applied-jobs")} style={{ width: "100%", padding: 18, background: COLORS.white, color: COLORS.navy, borderRadius: 12, border: `1px solid ${COLORS.navy}`, fontWeight: 800, cursor: "pointer" }}>Track History</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, padding: "40px 5% 100px" }}>
             <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />
             
             <div style={{ maxWidth: 800, margin: "0 auto" }}>
                {/* Back Link */}
                <button 
                  onClick={() => navigate(`/jobs/${id}`)}
                  style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", color: COLORS.gray, cursor: "pointer", marginBottom: 40, fontWeight: 700 }}
                  onMouseOver={(e) => e.currentTarget.style.color = COLORS.navy}
                  onMouseOut={(e) => e.currentTarget.style.color = COLORS.gray}
                >
                  <FaArrowLeft /> View role specification
                </button>

                <div style={{ marginBottom: 40 }}>
                   <h1 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: 8 }}>Application profile</h1>
                   <p style={{ color: COLORS.gray, fontSize: "1.1rem" }}>Expressing interest for <strong>{job.title}</strong> at <strong>{job.company}</strong>.</p>
                </div>

                <form onSubmit={handleSubmit} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 24, padding: 48, boxShadow: "0 10px 30px rgba(0, 0, 0, 0.03)" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, marginBottom: 32 }}>
                        <div>
                           <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}>Personal Identity *</label>
                           <input 
                             type="text" name="fullName" value={formData.fullName} onChange={handleChange} 
                             style={{ width: "100%", background: COLORS.bg, border: `1px solid ${errors.fullName ? "#ef4444" : COLORS.border}`, borderRadius: 8, padding: "14px 16px", color: COLORS.navy, outline: "none", boxSizing: "border-box", fontWeight: 500 }}
                             placeholder="Full Name"
                           />
                        </div>
                        <div>
                           <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}>Direct Channel *</label>
                           <input 
                             type="email" name="email" value={formData.email} onChange={handleChange} 
                             style={{ width: "100%", background: COLORS.bg, border: `1px solid ${errors.email ? "#ef4444" : COLORS.border}`, borderRadius: 8, padding: "14px 16px", color: COLORS.navy, outline: "none", boxSizing: "border-box", fontWeight: 500 }}
                             placeholder="Email Address"
                           />
                        </div>
                        <div>
                           <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}>Phone Contact *</label>
                           <input 
                             type="tel" name="phone" value={formData.phone} onChange={handleChange} 
                             style={{ width: "100%", background: COLORS.bg, border: `1px solid ${errors.phone ? "#ef4444" : COLORS.border}`, borderRadius: 8, padding: "14px 16px", color: COLORS.navy, outline: "none", boxSizing: "border-box", fontWeight: 500 }}
                             placeholder="+1 (555) 000-0000"
                           />
                        </div>
                        <div>
                           <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}>Technical Proficiency</label>
                           <input 
                             type="text" name="skills" value={formData.skills} onChange={handleChange} 
                             style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px", color: COLORS.navy, outline: "none", boxSizing: "border-box", fontWeight: 500 }}
                             placeholder="e.g. React, Node.js, Python"
                           />
                        </div>
                    </div>

                    {/* Resume Upload Panel */}
                    <div style={{ marginBottom: 32 }}>
                        <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}>Curriculum Vitae / Resume</label>
                        <div style={{ cursor: "pointer", position: "relative", background: COLORS.bg, border: `2px dashed ${COLORS.border}`, borderRadius: 12, padding: "40px 20px", textAlign: "center", transition: "all 0.2s" }} onMouseOver={(e) => e.currentTarget.style.borderColor = COLORS.accent} onMouseOut={(e) => e.currentTarget.style.borderColor = COLORS.border}>
                           <input 
                              type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} 
                              style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer" }} 
                           />
                           <FaCloudUploadAlt style={{ fontSize: "2.5rem", color: COLORS.gray, marginBottom: 12 }} />
                           <p style={{ color: COLORS.navy, fontWeight: 700, fontSize: "1rem" }}>{resumeFile ? resumeFile.name : "Select or drag profile files"}</p>
                           <p style={{ color: COLORS.gray, fontSize: "0.8rem" }}>PDF or DOCX (Maximum 5MB)</p>
                        </div>
                        {errors.resume && <p style={{ color: "#ef4444", fontSize: "0.8rem", marginTop: 8 }}>{errors.resume}</p>}
                    </div>

                    <div style={{ marginBottom: 40 }}>
                        <label style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 800, color: COLORS.gray, marginBottom: 12 }}>Professional Statement (Optional)</label>
                        <textarea 
                           name="coverLetter" value={formData.coverLetter} onChange={handleChange} rows={5}
                           style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "14px 16px", color: COLORS.navy, outline: "none", boxSizing: "border-box", resize: "none", fontSize: "1rem", lineHeight: 1.6, fontWeight: 500 }}
                           placeholder="Describe your alignment with this opportunity..."
                        />
                    </div>

                    <button 
                       type="submit" disabled={submitting}
                       style={{ width: "100%", padding: 18, background: COLORS.navy, color: "#fff", borderRadius: 8, border: "none", fontWeight: 800, fontSize: "1.1rem", cursor: "pointer", transition: "all 0.25s ease", opacity: submitting ? 0.7 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}
                       onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
                       onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
                    >
                        <FaPaperPlane /> {submitting ? "Transmitting..." : "Submit Formal Application"}
                    </button>
                </form>
             </div>
        </div>
    );
}

