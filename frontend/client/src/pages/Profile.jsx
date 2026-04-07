import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle, FaUser, FaBuilding, FaGlobe, FaGraduationCap, FaTools, FaLanguage, FaLock } from "react-icons/fa";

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

const statesAndCities = {
  "Andhra Pradesh": ["Vishakhapatnam", "Vijayawada", "Guntur"],
  "Assam": ["Guwahati", "Silchar", "Dibrugarh"],
  "Bihar": ["Patna", "Gaya", "Bhagalpur"],
  "Chhattisgarh": ["Raipur", "Bilaspur", "Durg"],
  "Goa": ["Panaji", "Margao", "Vasco da Gama"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara"],
  "Haryana": ["Gurgaon", "Faridabad", "Panipat"],
  "Himachal Pradesh": ["Shimla", "Dharamshala", "Manali"],
  "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad"],
  "Karnataka": ["Bangalore", "Mysore", "Mangalore"],
  "Kerala": ["Kochi", "Trivandrum", "Kozhikode"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur"],
  "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela"],
  "Punjab": ["Chandigarh", "Ludhiana", "Amritsar"],
  "Rajasthan": ["Jaipur", "Udaipur", "Jodhpur"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Erode", "Tirunelveli", "Thoothukudi", "Vellore", "Thanjavur"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Noida"],
  "Uttarakhand": ["Dehradun", "Haridwar", "Nainital"],
  "West Bengal": ["Kolkata", "Howrah", "Durgapur"]
};

const salaries = ["< ₹2L", "₹2L-₹5L", "₹5L-₹10L", "₹10L-₹20L", "> ₹20L"];
const languageOptions = ["English", "Hindi", "Tamil", "Telugu", "Kannada", "Gujarati", "Bengali", "Marathi"];

export default function Profile() {
  const { token, user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "", email: "", contact: "", state: "", city: "", 
    expectedSalary: "", experience: "", jobRole: "", education: "", 
    about: "", skillsInput: "", linkedin: "", github: "", portfolio: "",
    companyName: "", designation: "", website: ""
  });

  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        ...user,
        skillsInput: user.skills?.join(", ") || "",
      });
      if (user.state) setCities(statesAndCities[user.state] || []);
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === "state") {
      setCities(statesAndCities[value] || []);
      setFormData(prev => ({ ...prev, city: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const updatedSkills = formData.skillsInput.split(",").map(s => s.trim()).filter(Boolean);
    const dataToSend = { ...formData, skills: updatedSkills };

    try {
      const res = await axios.put("http://localhost:5000/api/user/update", dataToSend, {
        headers: { Authorization: `Bearer ${token}` }
      });
      login(token, res.data.user);
      navigate("/my-profile");
    } catch (err) {
      console.error(err);
      alert("Update failed. Please try again.");
    } finally { setLoading(false); }
  };

  return (
    <div style={{ backgroundColor: COLORS.bg, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, padding: "40px 5% 100px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        
        {/* Back Navigator */}
        <button 
          onClick={() => navigate(-1)}
          style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", color: COLORS.gray, cursor: "pointer", marginBottom: 40, fontWeight: 700 }}
          onMouseOver={(e) => e.currentTarget.style.color = COLORS.navy}
          onMouseOut={(e) => e.currentTarget.style.color = COLORS.gray}
        >
          <FaArrowLeft /> View Profile Dashboard
        </button>

        <div style={{ marginBottom: 40 }}>
           <h1 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: 8 }}>Modify profile</h1>
           <p style={{ color: COLORS.gray, fontSize: "1.1rem" }}>Update your profile and professional details on the network.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          
          {/* SEC 1: Corporate Identity */}
          <Section title="Identity & Branding" icon={<FaUser/>}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                 <Input label="Full Legal Name" name="name" value={formData.name} onChange={handleChange} required />
                 <Input label="Primary Identifier (Email)" name="email" value={formData.email} onChange={handleChange} required disabled />
                 <Input label="Secure Contact Line" name="contact" value={formData.contact} onChange={handleChange} placeholder="+1 (555) 000-0000" />
                 <div style={{ display: "flex", gap: 12 }}>
                    <div style={{ flex: 1 }}>
                       <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, color: COLORS.gray, textTransform: "uppercase", marginBottom: 10 }}>State</label>
                       <select name="state" value={formData.state} onChange={handleChange} style={{ width: "100%", padding: 14, background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, outline: "none", color: COLORS.navy, fontWeight: 500 }}>
                          <option value="">Select Region</option>
                          {Object.keys(statesAndCities).map(s => <option key={s} value={s}>{s}</option>)}
                       </select>
                    </div>
                    <div style={{ flex: 1 }}>
                       <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, color: COLORS.gray, textTransform: "uppercase", marginBottom: 10 }}>City</label>
                       <select name="city" value={formData.city} onChange={handleChange} disabled={!formData.state} style={{ width: "100%", padding: 14, background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, outline: "none", color: COLORS.navy, fontWeight: 500 }}>
                          <option value="">{formData.state ? "Select Hub" : "Hub Pending"}</option>
                          {cities.map(c => <option key={c} value={c}>{c}</option>)}
                       </select>
                    </div>
                 </div>
              </div>
          </Section>

          {/* SEC 2: Organization (Recruiters) / Pedigree (Users) */}
          {user?.role === "recruiter" ? (
             <Section title="Organizational Profile" icon={<FaBuilding/>}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
                   <Input label="Corporation Name" name="companyName" value={formData.companyName} onChange={handleChange} placeholder="e.g. Acme Corp" />
                   <Input label="Job Title" name="designation" value={formData.designation} onChange={handleChange} placeholder="e.g. Talent Director" />
                </div>
                <Input label="Corporate Portal (Website)" name="website" value={formData.website} onChange={handleChange} placeholder="https://organization.com" />
             </Section>
          ) : (
             <Section title="qualifications" icon={<FaGraduationCap/>}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
                   <div style={{ flex: 1 }}>
                       <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, color: COLORS.gray, textTransform: "uppercase", marginBottom: 10 }}>Target Remuneration</label>
                       <select name="expectedSalary" value={formData.expectedSalary} onChange={handleChange} style={{ width: "100%", padding: 14, background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, outline: "none", color: COLORS.navy, fontWeight: 500 }}>
                          <option value="">Select Range</option>
                          {salaries.map(s => <option key={s} value={s}>{s}</option>)}
                       </select>
                    </div>
                   <Input label="Years of Specialization" name="experience" type="number" value={formData.experience} onChange={handleChange} placeholder="0" />
                </div>
                <Input label="Highest Academic Achievement" name="education" value={formData.education} onChange={handleChange} placeholder="e.g. Master's in Computer Science" />
             </Section>
          )}

          {/* SEC 3: Intelligence & Meta-data */}
          <Section title="Intelligence Node" icon={<FaTools/>}>
             <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, color: COLORS.gray, textTransform: "uppercase", marginBottom: 10 }}>Role Narrative / About Me</label>
                <textarea name="about" value={formData.about} onChange={handleChange} rows={5} style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: 16, color: COLORS.navy, fontSize: "1rem", lineHeight: 1.6, resize: "none", outline: "none", fontWeight: 500 }} placeholder="Define your professional perspective..." />
             </div>
             {user?.role !== "recruiter" && (
                <Input label="Technical Skill Nodes (Comma separated)" name="skillsInput" value={formData.skillsInput} onChange={handleChange} placeholder="React, Node.js, Python..." />
             )}
          </Section>

          {/* SEC 4: Digital Footprint */}
          <Section title="Connectivity profile" icon={<FaGlobe/>}>
             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <Input label="LinkedIn Professional URL" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/username" />
                <Input label="Portfolio / Personal Domain" name="portfolio" value={formData.portfolio} onChange={handleChange} placeholder="https://yourwork.com" />
                {user?.role !== "recruiter" && (
                   <Input label="GitHub Technical Hub" name="github" value={formData.github} onChange={handleChange} placeholder="https://github.com/username" />
                )}
             </div>
          </Section>

          <div style={{ paddingTop: 40, borderTop: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "flex-end" }}>
             <button type="submit" disabled={loading} style={{ padding: "16px 48px", background: COLORS.navy, color: "#fff", border: "none", borderRadius: 12, fontWeight: 800, fontSize: "1.1rem", cursor: "pointer", transition: "all 0.25s ease", display: "flex", alignItems: "center", gap: 12 }}>
                {loading ? "Transmitting..." : "Update Official profile"} <FaCheckCircle />
             </button>
          </div>

        </form>
      </div>
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <div style={{ background: COLORS.white, borderRadius: 24, padding: 48, border: `1px solid ${COLORS.border}`, boxShadow: "0 4px 6px -1px rgba(0,0,0,0.03)" }}>
       <h2 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: 32, display: "flex", alignItems: "center", gap: 15 }}>
          <span style={{ color: COLORS.accent }}>{icon}</span> {title}
       </h2>
       {children}
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div style={{ flex: 1 }}>
       <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 800, color: COLORS.gray, textTransform: "uppercase", marginBottom: 10 }}>{label}</label>
       <input {...props} style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: 14, color: COLORS.navy, fontWeight: 500, outline: "none", boxSizing: "border-box", opacity: props.disabled ? 0.6 : 1 }} />
    </div>
  );
}

