import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import axios from "axios";
import { 
  FaEdit, FaMapMarkerAlt, FaGraduationCap, FaBriefcase, 
  FaEnvelope, FaPhone, FaGlobe, FaLinkedin, FaGithub,
  FaFileAlt, FaBookmark, FaPaperPlane, FaUpload, FaDownload
} from "react-icons/fa";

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

export default function MyProfile() {
  const { user, token, setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [savedJobs, setSavedJobs] = useState([]);

  const fetchSavedJobs = async () => {
    try {
      if (!token) return;
      const res = await axios.get("http://localhost:5000/api/user/saved-jobs", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSavedJobs(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchUserData = async () => {
    try {
      if (!token) return;
      const res = await axios.get("http://localhost:5000/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data); 
      localStorage.setItem("user", JSON.stringify(res.data));
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    if (token) {
      fetchUserData();
      fetchSavedJobs();
    }
  }, [token]);

  if (!user) {
    return (
      <div style={{ background: COLORS.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.navy, fontWeight: 600, fontFamily: "'Outfit', sans-serif" }}>
        Loading Profile...
      </div>
    );
  }

  // Calculate profile completeness
  const fields = ["name", "email", "contact", "state", "city", "expectedSalary", "experience", "jobRole", "education", "about", "skills"];
  const filledFields = fields.filter(f => user[f] && (Array.isArray(user[f]) ? user[f].length > 0 : true));
  const completeness = Math.round((filledFields.length / fields.length) * 100);

  return (
    <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, padding: "40px 5% 100px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        
        {/* Header Profile Card */}
        <div style={{ background: COLORS.white, borderRadius: 16, padding: "32px", border: `1px solid ${COLORS.border}`, boxShadow: "0 4px 12px rgba(0,0,0,0.03)", marginBottom: 32 }}>
           <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 32 }}>
             
             {/* Info Section */}
             <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap", flex: 1 }}>
                <div style={{ width: 110, height: 110, borderRadius: "50%", background: COLORS.navy, color: COLORS.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem", fontWeight: 700, flexShrink: 0, border: `4px solid ${COLORS.lightGray}` }}>
                  {user.name ? user.name[0].toUpperCase() : "U"}
                </div>
                <div style={{ flex: 1, minWidth: 280 }}>
                   <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8, flexWrap: "wrap" }}>
                     <h1 style={{ fontSize: "2.4rem", fontWeight: 700, color: COLORS.navy, margin: 0 }}>{user.name}</h1>
                     {user.role === "user" && (
                       <span style={{ background: "#D1FAE5", color: "#065F46", padding: "6px 14px", borderRadius: 20, fontSize: "0.85rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
                         <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10B981" }}></div> Open to Work
                       </span>
                     )}
                     {user.role === "admin" && (
                       <span style={{ background: "#FEE2E2", color: "#991B1B", padding: "6px 14px", borderRadius: 20, fontSize: "0.85rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
                         <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#DC2626" }}></div> System Administrator
                       </span>
                     )}
                   </div>
                   <p style={{ fontSize: "1.25rem", color: COLORS.accent, fontWeight: 600, marginBottom: 12 }}>
                     {user.role === "admin" ? "System Administrator" : user.role === "recruiter" ? (user.designation || "Recruiter") : (user.jobRole || "Professional")}
                   </p>
                   <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", marginBottom: 16 }}>
                     {user.role !== "admin" && (
                       <span style={{ color: COLORS.gray, display: "flex", alignItems: "center", gap: 8, fontSize: "0.95rem", fontWeight: 500 }}>
                         <FaMapMarkerAlt /> {user.city || "Not Specified"}, {user.state || "Not Specified"}
                       </span>
                     )}
                     {user.role === "user" && user.experience && (
                       <span style={{ color: COLORS.gray, display: "flex", alignItems: "center", gap: 8, fontSize: "0.95rem", fontWeight: 500 }}>
                         <FaBriefcase /> {user.experience} Years Exp.
                       </span>
                     )}
                     {user.role === "recruiter" && user.companyName && (
                       <span style={{ color: COLORS.gray, display: "flex", alignItems: "center", gap: 8, fontSize: "0.95rem", fontWeight: 500 }}>
                         <FaBriefcase /> {user.companyName}
                       </span>
                     )}
                   </div>
                   <p style={{ 
                     fontSize: "1rem", 
                     color: COLORS.gray, 
                     lineHeight: 1.6, 
                     fontWeight: 400, 
                     maxWidth: "800px",
                     display: "-webkit-box",
                     WebkitLineClamp: 3,
                     WebkitBoxOrient: "vertical",
                     overflow: "hidden",
                     margin: 0
                   }}>
                     {user.about || "A highly motivated professional seeking new opportunities to leverage my technical skills and deliver impactful results. Passionate about continuous learning and contributing to innovative projects."}
                   </p>
                </div>
             </div>

             {/* Action Buttons */}
             <div style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: 200 }}>
                <button 
                  onClick={() => navigate("/profile/edit")}
                  style={{ padding: "12px 20px", background: COLORS.navy, color: COLORS.white, border: "none", borderRadius: 8, fontWeight: 600, fontSize: "0.95rem", cursor: "pointer", transition: "background 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%" }}
                  onMouseOver={(e) => e.currentTarget.style.background = "#071630"}
                  onMouseOut={(e) => e.currentTarget.style.background = COLORS.navy}
                >
                  <FaEdit /> Edit Profile
                </button>
                {user.role === "user" && (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <button 
                      style={{ padding: "10px 12px", background: COLORS.lightGray, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}
                      onMouseOver={(e) => e.currentTarget.style.background = "#E2E8F0"}
                      onMouseOut={(e) => e.currentTarget.style.background = COLORS.lightGray}
                      onClick={() => alert("Upload Resume Functionality Pending")}
                    >
                      <FaUpload /> Upload Resume
                    </button>
                    <button 
                      style={{ padding: "10px 12px", background: COLORS.white, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}
                      onMouseOver={(e) => e.currentTarget.style.background = COLORS.lightGray}
                      onMouseOut={(e) => e.currentTarget.style.background = COLORS.white}
                      onClick={() => alert("Download Resume Functionality Pending")}
                    >
                      <FaDownload /> Download
                    </button>
                  </div>
                )}
             </div>
           </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32 }}>
           
           {/* Left Column (Main Info) */}
           <div style={{ flex: 2, display: "flex", flexDirection: "column", gap: 32 }}>
              
              {/* About Section */}
              {user.role !== "admin" && (
                <SectionCard title="About Me" icon={<FaFileAlt />}>
                 <p style={{ lineHeight: 1.8, fontSize: "1rem", color: COLORS.gray, whiteSpace: "pre-line", fontWeight: 400 }}>
                    {user.about || "No professional summary provided yet. Stand out to recruiters by adding a compelling summary of your skills and career goals."}
                 </p>
              </SectionCard>
              )}

              {user.role === "admin" && (
                 <SectionCard title="System Administrator Overview" icon={<FaBriefcase />}>
                    <p style={{ color: COLORS.gray, fontSize: "0.95rem", lineHeight: 1.6, marginBottom: 20 }}>
                       Welcome to your administrative profile. From here, you manage the entire platform. 
                       Please use the main dashboard to oversee users, activity, and platform metrics.
                    </p>
                    <button onClick={() => navigate("/dashboard")} style={{ padding: "10px 20px", background: COLORS.accent, color: COLORS.white, border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>
                       Go to Admin Dashboard
                    </button>
                 </SectionCard>
              )}

              {user.role === "recruiter" && (
                 <SectionCard title="Recruiter Activity & Postings" icon={<FaBriefcase />}>
                    <p style={{ color: COLORS.gray, fontSize: "0.95rem", lineHeight: 1.6, marginBottom: 20 }}>
                       Manage your job postings and review incoming candidate applications directly from your recruiter dashboard.
                    </p>
                    <button onClick={() => navigate("/dashboard")} style={{ padding: "10px 20px", background: COLORS.accent, color: COLORS.white, border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>
                       Manage Active Postings
                    </button>
                 </SectionCard>
              )}

              {/* Work Experience */}
              {user.role === "user" && (
                <>
                  <SectionCard title="Work Experience" icon={<FaBriefcase />}>
                 <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    {user.experienceHistory?.length > 0 ? (
                       user.experienceHistory.map((work, idx) => (
                           <TimelineItem 
                             key={idx}
                             role={work.role} 
                             company={work.company} 
                             duration={work.duration} 
                             achievements={work.achievements} 
                             isLast={idx === user.experienceHistory.length - 1} 
                           />
                       ))
                    ) : (
                       <>
                         <TimelineItem 
                           role={user.jobRole || "Senior Professional"} 
                           company="Tech Solutions Inc." 
                           duration="2021 – Present" 
                           achievements={[
                             "Spearheaded the development of scalable web applications using modern frameworks.",
                             "Improved application performance by 30% through optimized rendering and code-splitting.",
                             "Mentored junior developers and conducted code reviews to maintain high-quality code standards."
                           ]} 
                           isLast={false} 
                         />
                         <TimelineItem 
                           role="Software Engineer" 
                           company="Innovatech LLC" 
                           duration="2018 – 2021" 
                           achievements={[
                             "Designed and implemented RESTful APIs serving over 10 million daily requests.",
                             "Collaborated with cross-functional teams to deliver 5 major product releases on schedule."
                           ]} 
                           isLast={true} 
                         />
                       </>
                    )}
                 </div>
              </SectionCard>

              {/* Education */}
              <SectionCard title="Education" icon={<FaGraduationCap />}>
                 <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {user.educationHistory?.length > 0 ? (
                       user.educationHistory.map((edu, idx) => (
                           <EducationCard 
                             key={idx}
                             degree={edu.degree} 
                             institution={edu.institution} 
                             year={edu.year} 
                           />
                       ))
                    ) : (
                       <EducationCard 
                         degree={user.education || "Bachelor of Science in Computer Science"} 
                         institution="University of Technology" 
                         year={new Date().getFullYear() - (user.experience || 2)} 
                       />
                    )}
                 </div>
              </SectionCard>

              {/* Skills */}
              <SectionCard title="Key Skills" icon={<span style={{ fontWeight: 800 }}>{'</>'}</span>}>
                 {user.skills?.length > 0 ? (
                   <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                     
                     {/* Highlighted Top Skills with Level Bars */}
                     <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        {user.skills.slice(0, 3).map((skill, i) => {
                          const levels = [92, 85, 78];
                          const level = levels[i] || 70;
                          return (
                            <div key={`hs-${i}`}>
                              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                                <span style={{ fontSize: "0.95rem", fontWeight: 700, color: COLORS.navy }}>{skill}</span>
                                <span style={{ fontSize: "0.85rem", fontWeight: 700, color: COLORS.accent }}>{level}%</span>
                              </div>
                              <div style={{ width: "100%", background: COLORS.lightGray, height: 8, borderRadius: 4, overflow: "hidden" }}>
                                <div style={{ width: `${level}%`, background: i === 0 ? COLORS.navy : COLORS.accent, height: "100%", borderRadius: 4, transition: "width 1s ease-in-out" }}></div>
                              </div>
                            </div>
                          );
                        })}
                     </div>

                     {/* Remaining Skills as Tags */}
                     {user.skills.length > 3 && (
                       <div style={{ display: "flex", flexWrap: "wrap", gap: 10, paddingTop: 16, borderTop: `1px solid ${COLORS.lightGray}` }}>
                          {user.skills.slice(3).map((skill, i) => (
                            <span key={`ts-${i}`} style={{ padding: "6px 14px", background: COLORS.white, color: COLORS.gray, border: `1px solid ${COLORS.border}`, borderRadius: 20, fontSize: "0.85rem", fontWeight: 600 }}>
                              {skill}
                            </span>
                          ))}
                       </div>
                     )}
                   </div>
                 ) : (
                   <p style={{ color: COLORS.gray, fontSize: "0.95rem" }}>No skills added yet.</p>
                 )}
              </SectionCard>

              {/* Projects */}
              <SectionCard title="Key Projects" icon={<span style={{ fontWeight: 800 }}>{'{}'}</span>}>
                 <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    {user.projects?.length > 0 ? (
                       user.projects.map((proj, idx) => (
                          <ProjectCard 
                            key={idx}
                            title={proj.title}
                            description={proj.description}
                            technologies={proj.technologies}
                            githubLink={proj.githubLink}
                            liveLink={proj.liveLink}
                          />
                       ))
                    ) : (
                       <>
                          <ProjectCard 
                            title="Corporate Analytics Dashboard"
                            description="A comprehensive dashboard for enterprise teams to track revenue, inventory, and user engagement metrics in real-time."
                            technologies={["React", "Node.js", "MongoDB", "Chart.js"]}
                            githubLink="https://github.com"
                            liveLink="https://example.com"
                          />
                          <ProjectCard 
                            title="Automated Role Tracker"
                            description="A personal application tracking system with automated email fetching to update CRM statuses without manual input."
                            technologies={["Python", "FastAPI", "PostgreSQL", "Docker"]}
                            githubLink="https://github.com"
                          />
                       </>
                    )}
                 </div>
              </SectionCard>

              {/* Application Tracker */}
              <SectionCard title="Job Application Status" icon={<FaBriefcase />}>
                 <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {(user.appliedJobs?.length > 0 && typeof user.appliedJobs[0] === 'object' && user.appliedJobs[0].title) ? (
                        user.appliedJobs.map((job, idx) => (
                          <div key={`aj-${idx}`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", border: `1px solid ${COLORS.border}`, borderRadius: 8, background: COLORS.white }}>
                             <div>
                                <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: COLORS.navy, marginBottom: 4 }}>{job.title}</h4>
                                <p style={{ fontSize: "0.9rem", color: COLORS.gray, margin: 0 }}>{job.company || "Company Name"}</p>
                             </div>
                             <div>
                                {getStatusBadge(job.status)}
                             </div>
                          </div>
                        ))
                    ) : (
                       <>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", border: `1px solid ${COLORS.border}`, borderRadius: 8, background: COLORS.white }}>
                             <div>
                                <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: COLORS.navy, marginBottom: 4 }}>Senior Frontend Engineer</h4>
                                <p style={{ fontSize: "0.9rem", color: COLORS.gray, margin: 0 }}>TechNova Innovations</p>
                             </div>
                             <div>
                                {getStatusBadge("Shortlisted")}
                             </div>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", border: `1px solid ${COLORS.border}`, borderRadius: 8, background: COLORS.white }}>
                             <div>
                                <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: COLORS.navy, marginBottom: 4 }}>Full Stack Developer</h4>
                                <p style={{ fontSize: "0.9rem", color: COLORS.gray, margin: 0 }}>DevSolutions Ltd.</p>
                             </div>
                             <div>
                                {getStatusBadge("Applied")}
                             </div>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", border: `1px solid ${COLORS.border}`, borderRadius: 8, background: COLORS.white }}>
                             <div>
                                <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: COLORS.navy, marginBottom: 4 }}>React Native Developer</h4>
                                <p style={{ fontSize: "0.9rem", color: COLORS.gray, margin: 0 }}>MobileApps Co.</p>
                             </div>
                             <div>
                                {getStatusBadge("Rejected")}
                             </div>
                          </div>
                       </>
                    )}
                 </div>
              </SectionCard>
                </>
              )}

           </div>

           {/* Right Column (Sidebar) */}
           <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 32 }}>
              
              {/* Contact Information */}
              <SectionCard title="Contact Details" icon={<FaEnvelope />}>
                 <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <ContactRow icon={<FaEnvelope />} value={user.email} />
                    <ContactRow icon={<FaPhone />} value={user.contact || "Not Provided"} />
                    {user.portfolio && <ContactRow icon={<FaGlobe />} value="Portfolio Website" link={user.portfolio} />}
                    {user.linkedin && <ContactRow icon={<FaLinkedin />} value="LinkedIn Profile" link={user.linkedin} />}
                    {user.github && <ContactRow icon={<FaGithub />} value="GitHub Profile" link={user.github} />}
                 </div>
              </SectionCard>

              {user.role === "user" && (
                <>
                  {/* Document Hub (Resume) */}
                  <SectionCard title="Resume" icon={<FaFileAlt />}>
                 <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {/* Resume Preview Box */}
                    <div style={{ 
                        width: "100%", height: 140, background: COLORS.bg, 
                        border: `2px dashed ${COLORS.border}`, borderRadius: 12, 
                        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                        position: "relative", overflow: "hidden"
                    }}>
                        <FaFileAlt style={{ fontSize: "2.5rem", color: COLORS.border, marginBottom: 8 }} />
                        <span style={{ fontSize: "0.9rem", color: COLORS.gray, fontWeight: 600 }}>
                            {user.resume ? "resume_official.pdf" : "No Resume Uploaded"}
                        </span>
                    </div>
                    {/* Action Buttons */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        <div style={{ display: "flex", gap: 10 }}>
                            <button style={{ flex: 1, padding: "10px", background: COLORS.navy, color: COLORS.white, border: "none", borderRadius: 8, fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "background 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = "#071630"} onMouseOut={(e) => e.currentTarget.style.background = COLORS.navy}>
                                <FaFileAlt /> View
                            </button>
                            <button style={{ flex: 1, padding: "10px", background: COLORS.white, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "background 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = COLORS.lightGray} onMouseOut={(e) => e.currentTarget.style.background = COLORS.white}>
                                <FaDownload /> Download
                            </button>
                        </div>
                        <button style={{ width: "100%", padding: "10px", background: COLORS.lightGray, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "background 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = "#E2E8F0"} onMouseOut={(e) => e.currentTarget.style.background = COLORS.lightGray}>
                            <FaUpload /> Update Resume
                        </button>
                    </div>
                 </div>
              </SectionCard>

              {/* Activity Summary */}
              {user.role !== "recruiter" && (
                <SectionCard title="Job Activity" icon={<FaBookmark />}>
                   <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                      <ActivityRow icon={<FaBookmark color={COLORS.accent} />} label="Saved Jobs" value={savedJobs.length} />
                      <ActivityRow icon={<FaPaperPlane color="#10B981" />} label="Applied Jobs" value={user.appliedJobs?.length || 0} />
                   </div>
                </SectionCard>
              )}

              {/* Profile Completion */}
              <div style={{ background: COLORS.white, borderRadius: 16, padding: "28px", border: `1px solid ${COLORS.border}`, boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
                 <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: COLORS.navy }}>Profile Completeness</h3>
                    <span style={{ fontSize: "1.1rem", fontWeight: 700, color: COLORS.accent }}>{completeness}%</span>
                 </div>
                 <div style={{ width: "100%", background: COLORS.lightGray, height: 8, borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ width: `${completeness}%`, background: COLORS.accent, height: "100%", borderRadius: 4, transition: "width 0.5s ease" }}></div>
                 </div>
                 {completeness < 100 && (
                   <p style={{ fontSize: "0.85rem", color: COLORS.gray, marginTop: 16, lineHeight: 1.6, fontWeight: 400 }}>
                     Complete your profile to increase your chances of being noticed by recruiters.
                   </p>
                 )}
              </div>

              {/* Saved Jobs List */}
              <SectionCard title="Saved Jobs" icon={<FaBookmark />}>
                 <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {savedJobs?.length > 0 ? (
                       savedJobs.slice(0, 3).map((job, idx) => (
                          <div key={`sj-${idx}`} style={{ padding: "16px", border: `1px solid ${COLORS.border}`, borderRadius: 8, background: COLORS.bg }}>
                             <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: COLORS.navy, marginBottom: 4 }}>{job.title}</h4>
                             <p style={{ fontSize: "0.9rem", color: COLORS.gray, margin: 0, marginBottom: 12 }}>{job.company || "Company Name"}</p>
                             <button style={{ width: "100%", padding: "8px", background: COLORS.accent, color: COLORS.white, border: "none", borderRadius: 6, fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "background 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = "#2563EB"} onMouseOut={(e) => e.currentTarget.style.background = COLORS.accent}>
                                <FaPaperPlane /> Quick Apply
                             </button>
                          </div>
                       ))
                    ) : (
                       <>
                          <div style={{ padding: "16px", border: `1px solid ${COLORS.border}`, borderRadius: 8, background: COLORS.bg }}>
                             <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: COLORS.navy, marginBottom: 4 }}>Product Designer</h4>
                             <p style={{ fontSize: "0.9rem", color: COLORS.gray, margin: 0, marginBottom: 12 }}>Creative Solutions</p>
                             <button style={{ width: "100%", padding: "8px", background: COLORS.accent, color: COLORS.white, border: "none", borderRadius: 6, fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "background 0.2s" }} onMouseOver={(e) => e.currentTarget.style.background = "#2563EB"} onMouseOut={(e) => e.currentTarget.style.background = COLORS.accent}>
                                <FaPaperPlane /> Quick Apply
                             </button>
                          </div>
                       </>
                    )}
                 </div>
              </SectionCard>
                </>
              )}

              {/* Notifications */}
              <SectionCard title="Notifications" icon={<span style={{ fontWeight: 800 }}>🔔</span>}>
                 <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {/* Notification 1 */}
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "12px", background: COLORS.bg, borderRadius: 8, borderLeft: `3px solid ${COLORS.accent}` }}>
                       <div style={{ fontSize: "1.2rem" }}>👀</div>
                       <div>
                          <p style={{ fontSize: "0.9rem", color: COLORS.navy, fontWeight: 600, margin: 0, marginBottom: 4 }}>Your profile was viewed</p>
                          <p style={{ fontSize: "0.8rem", color: COLORS.gray, margin: 0 }}>TechNova Inc. viewed your profile summary.</p>
                       </div>
                    </div>
                    {/* Notification 2 */}
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "12px", background: COLORS.bg, borderRadius: 8, borderLeft: `3px solid #10B981` }}>
                       <div style={{ fontSize: "1.2rem" }}>✨</div>
                       <div>
                          <p style={{ fontSize: "0.9rem", color: COLORS.navy, fontWeight: 600, margin: 0, marginBottom: 4 }}>Application status updated</p>
                          <p style={{ fontSize: "0.8rem", color: COLORS.gray, margin: 0 }}>Your application status has been recently modified.</p>
                       </div>
                    </div>
                 </div>
              </SectionCard>

              {/* Settings & Preferences */}
              <SectionCard title="Quick Settings" icon={<span style={{ fontWeight: 800 }}>⚙️</span>}>
                 <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <button 
                      onClick={() => navigate("/profile/edit")}
                      style={{ padding: "12px", background: COLORS.bg, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontWeight: 600, fontSize: "0.9rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "all 0.2s" }} 
                      onMouseOver={(e) => { e.currentTarget.style.background = COLORS.navy; e.currentTarget.style.color = COLORS.white; }} 
                      onMouseOut={(e) => { e.currentTarget.style.background = COLORS.bg; e.currentTarget.style.color = COLORS.navy; }}
                    >
                       <span style={{ display: "flex", alignItems: "center", gap: 10 }}><FaEdit /> Edit Profile Information</span>
                       <span style={{ fontSize: "1.1rem" }}>→</span>
                    </button>
                    
                    <button 
                      onClick={() => navigate("/change-password")}
                      style={{ padding: "12px", background: COLORS.bg, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontWeight: 600, fontSize: "0.9rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "all 0.2s" }}
                      onMouseOver={(e) => { e.currentTarget.style.background = COLORS.navy; e.currentTarget.style.color = COLORS.white; }} 
                      onMouseOut={(e) => { e.currentTarget.style.background = COLORS.bg; e.currentTarget.style.color = COLORS.navy; }}
                    >
                       <span style={{ display: "flex", alignItems: "center", gap: 10 }}><span style={{ fontWeight: 800 }}>🔒</span> Change Password</span>
                       <span style={{ fontSize: "1.1rem" }}>→</span>
                    </button>

                    <button 
                      onClick={() => alert("Notification Preferences Setting Toggled")}
                      style={{ padding: "12px", background: COLORS.bg, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontWeight: 600, fontSize: "0.9rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "all 0.2s" }}
                      onMouseOver={(e) => { e.currentTarget.style.background = COLORS.navy; e.currentTarget.style.color = COLORS.white; }} 
                      onMouseOut={(e) => { e.currentTarget.style.background = COLORS.bg; e.currentTarget.style.color = COLORS.navy; }}
                    >
                       <span style={{ display: "flex", alignItems: "center", gap: 10 }}><span style={{ fontWeight: 800 }}>⚙️</span> Notification Preferences</span>
                       <span style={{ fontSize: "1.1rem" }}>→</span>
                    </button>
                 </div>
              </SectionCard>



           </div>
        </div>
      </div>
    </div>
  );
}

function SectionCard({ title, icon, children }) {
  return (
    <div style={{ background: COLORS.white, borderRadius: 16, padding: "28px", border: `1px solid ${COLORS.border}`, boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
       <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: COLORS.navy, marginBottom: 24, display: "flex", alignItems: "center", gap: 12, textTransform: "uppercase", letterSpacing: "0.5px" }}>
          <span style={{ color: COLORS.accent, fontSize: "1.3rem", display: "flex" }}>{icon}</span> {title}
       </h2>
       {children}
    </div>
  );
}

function ContactRow({ icon, value, link }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
       <div style={{ color: COLORS.gray, fontSize: "1.2rem", width: 24, textAlign: "center", display: "flex", justifyContent: "center" }}>{icon}</div>
       {link ? (
         <a href={link} target="_blank" rel="noopener noreferrer" style={{ color: COLORS.navy, fontWeight: 500, fontSize: "1rem", textDecoration: "none" }} onMouseOver={(e) => e.target.style.color = COLORS.accent} onMouseOut={(e) => e.target.style.color = COLORS.navy}>{value}</a>
       ) : (
         <p style={{ fontSize: "1rem", fontWeight: 500, color: COLORS.navy, margin: 0, wordBreak: "break-all" }}>{value}</p>
       )}
    </div>
  );
}

function ActivityRow({ icon, label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 16, borderBottom: `1px solid ${COLORS.lightGray}` }}>
       <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: "1.3rem", display: "flex" }}>{icon}</div>
          <span style={{ fontSize: "1rem", fontWeight: 500, color: COLORS.gray }}>{label}</span>
       </div>
       <span style={{ fontSize: "1.2rem", fontWeight: 700, color: COLORS.navy }}>{value}</span>
    </div>
  );
}

function TimelineItem({ role, company, duration, achievements, isLast }) {
  return (
    <div style={{ display: "flex", gap: 20 }}>
      {/* Timeline Indicator */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 14, height: 14, borderRadius: "50%", background: COLORS.accent, border: `3px solid ${COLORS.lightGray}`, zIndex: 2, marginTop: 6 }}></div>
        {!isLast && <div style={{ width: 2, flex: 1, background: COLORS.border, margin: "4px 0", minHeight: 40 }}></div>}
      </div>
      {/* Timeline Content */}
      <div style={{ paddingBottom: isLast ? 0 : 32, flex: 1 }}>
        <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: COLORS.navy, marginBottom: 4 }}>{role}</h4>
        <p style={{ fontSize: "0.95rem", color: COLORS.accent, fontWeight: 600, marginBottom: 12 }}>
          {company} <span style={{ color: COLORS.gray, fontWeight: 400, marginLeft: 8 }}>| {duration}</span>
        </p>
        <ul style={{ paddingLeft: 20, margin: 0, color: COLORS.gray, fontSize: "0.95rem", lineHeight: 1.6, display: "flex", flexDirection: "column", gap: 8 }}>
          {achievements.map((acc, i) => (
            <li key={i}>{acc}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function EducationCard({ degree, institution, year }) {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "flex-start", padding: "20px", border: `1px solid ${COLORS.border}`, borderRadius: 12, background: COLORS.bg, transition: "transform 0.2s", cursor: "default" }} onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-2px)"} onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}>
      <div style={{ width: 48, height: 48, borderRadius: 10, background: COLORS.white, color: COLORS.navy, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.6rem", flexShrink: 0, boxShadow: "0 2px 6px rgba(0,0,0,0.04)", border: `1px solid ${COLORS.border}` }}>
        <FaGraduationCap />
      </div>
      <div>
        <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: COLORS.navy, marginBottom: 4 }}>{degree}</h4>
        <p style={{ fontSize: "0.95rem", color: COLORS.accent, fontWeight: 600, marginBottom: 4 }}>{institution}</p>
        <p style={{ fontSize: "0.85rem", color: COLORS.gray, margin: 0, fontWeight: 500 }}>Completed: {year}</p>
      </div>
    </div>
  );
}

function ProjectCard({ title, description, technologies, githubLink, liveLink }) {
  return (
    <div style={{ padding: "24px", border: `1px solid ${COLORS.border}`, borderRadius: 12, background: COLORS.white, boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <h4 style={{ fontSize: "1.15rem", fontWeight: 700, color: COLORS.navy, margin: 0 }}>{title}</h4>
        <div style={{ display: "flex", gap: 12 }}>
          {githubLink && <a href={githubLink} target="_blank" rel="noreferrer" style={{ color: COLORS.gray, fontSize: "1.2rem", transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = COLORS.navy} onMouseOut={(e) => e.currentTarget.style.color = COLORS.gray} title="GitHub Repo"><FaGithub style={{ pointerEvents: 'none' }} /></a>}
          {liveLink && <a href={liveLink} target="_blank" rel="noreferrer" style={{ color: COLORS.accent, fontSize: "1.2rem", transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = COLORS.navy} onMouseOut={(e) => e.currentTarget.style.color = COLORS.accent} title="Live Project"><FaGlobe style={{ pointerEvents: 'none' }} /></a>}
        </div>
      </div>
      <p style={{ fontSize: "0.95rem", color: COLORS.gray, lineHeight: 1.6, marginBottom: 16 }}>{description}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {technologies.map((tech, i) => (
          <span key={i} style={{ padding: "4px 12px", background: COLORS.lightGray, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 6, fontSize: "0.8rem", fontWeight: 600 }}>
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

function getStatusBadge(status) {
   switch(status?.toLowerCase()) {
      case "shortlisted":
      case "hired":
      case "accepted":
         return <span style={{ padding: "6px 12px", background: "#D1FAE5", color: "#065F46", borderRadius: 16, fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase" }}>{status}</span>;
      case "rejected":
         return <span style={{ padding: "6px 12px", background: "#FEE2E2", color: "#B91C1C", borderRadius: 16, fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase" }}>{status}</span>;
      case "applied":
      case "pending":
      default:
         return <span style={{ padding: "6px 12px", background: "#F1F5F9", color: "#64748B", border: `1px solid #E2E8F0`, borderRadius: 16, fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase" }}>{status || "Applied"}</span>;
   }
}
