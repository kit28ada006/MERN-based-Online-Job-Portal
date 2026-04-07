import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import { FiSearch, FiMapPin, FiBriefcase, FiTrendingUp, FiArrowRight, FiCheckCircle, FiShield, FiUpload, FiMousePointer, FiUsers, FiPlus, FiMessageSquare, FiMail, FiPhone, FiLinkedin, FiTwitter, FiGithub, FiInstagram } from "react-icons/fi";

// ── Corporate Design Tokens ──────────────────────────────────────────────
const COLORS = {
  navy: "#0A1F44", 
  white: "#FFFFFF",
  accent: "#3B82F6", // Primary Blue
  gray: "#64748B",
  lightGray: "#F1F5F9",
  border: "#E2E8F0",
  bg: "#F8FAFC",
};

const PRIMARY_BTN = {
  padding: "18px 40px",
  background: COLORS.accent,
  color: "#fff",
  border: "none",
  borderRadius: 12,
  fontWeight: 800,
  cursor: "pointer",
  fontSize: "1.05rem",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  boxShadow: "0 10px 15px -3px rgba(59, 130, 246, 0.2)",
  outline: "none"
};

const SECONDARY_BTN = {
  padding: "18px 40px",
  background: "#fff",
  color: COLORS.navy,
  border: `1px solid ${COLORS.border}`,
  borderRadius: 12,
  fontWeight: 800,
  cursor: "pointer",
  fontSize: "1.05rem",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  outline: "none"
};

// ── Fade-in Hook ──────────────────────────────────────────────────────────
function useFadeIn() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// ── Section Wrapper ──────────────────────────────────────────────────────
function Section({ children, id, className = "", style = {} }) {
  const ref = useFadeIn();
  return (
    <section
      id={id}
      ref={ref}
      className={`fade-in ${className}`}
      style={{
        opacity: 0,
        transform: "translateY(20px)",
        transition: "all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

export default function Home() {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [search, setSearch] = useState({ title: "", location: "" });

  return (
    <div style={{ backgroundColor: COLORS.white, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

      {/* Hero Section */}
      <Section id="home" style={{ 
        position: "relative", 
        minHeight: "90vh", 
        display: "flex", 
        alignItems: "center", 
        padding: "0 8%", 
        background: `linear-gradient(135deg, #FFFFFF 0%, #EFF6FF 100%)`, 
        zIndex: 10 
      }}>
        <div style={{ 
          maxWidth: 1400, 
          margin: "0 auto", 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", 
          gap: 60, 
          alignItems: "center",
          width: "100%"
        }}>
          
          {/* Hero Left Content */}
          <div style={{ zIndex: 20 }}>
            <span style={{ 
              fontSize: "0.85rem", 
              fontWeight: 800, 
              color: COLORS.accent, 
              background: "#DBEAFE", 
              padding: "6px 16px", 
              borderRadius: 50, 
              marginBottom: 24, 
              display: "inline-block",
              letterSpacing: "1px"
            }}>GLOBAL JOB NETWORK</span>
            
            <h1 style={{ 
              fontSize: "clamp(3.5rem, 6vw, 4.8rem)", 
              fontWeight: 800, 
              lineHeight: 1.05, 
              marginBottom: 24,
              color: COLORS.navy,
              letterSpacing: "-0.03em"
            }}>
              Find Your <br/> <span style={{ color: COLORS.accent }}>Dream Job</span> Today.
            </h1>
            
            <p style={{ 
              fontSize: "1.25rem", 
              fontWeight: 400, 
              color: COLORS.gray, 
              marginBottom: 48, 
              lineHeight: 1.7, 
              maxWidth: 550 
            }}>
              The world's most innovative organizations are looking for talent like you. Start your career journey now.
            </p>

            {/* Hero Search Bar */}
            <div style={{ 
              background: COLORS.white, 
              borderRadius: 16, 
              padding: "8px", 
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.08)", 
              border: `1px solid ${COLORS.border}`, 
              display: "flex", 
              gap: 8, 
              marginBottom: 40,
              maxWidth: 650,
              flexWrap: "wrap"
            }}>
              <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
                <FiSearch style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: COLORS.gray }} />
                <input 
                  type="text" 
                  placeholder="Job title or keywords" 
                  value={search.title}
                  onChange={(e) => setSearch({...search, title: e.target.value})}
                  style={{ width: "100%", padding: "16px 16px 16px 48px", border: "none", borderRadius: 12, outline: "none", fontSize: "0.95rem" }} 
                />
              </div>
              <div style={{ position: "relative", flex: 1, minWidth: 200, borderLeft: `1px solid ${COLORS.border}` }}>
                <FiMapPin style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: COLORS.gray }} />
                <input 
                  type="text" 
                  placeholder="Location" 
                  value={search.location}
                  onChange={(e) => setSearch({...search, location: e.target.value})}
                  style={{ width: "100%", padding: "16px 16px 16px 48px", border: "none", borderRadius: 12, outline: "none", fontSize: "0.95rem" }} 
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              <button
                onClick={() => navigate("/my-profile")}
                style={{ 
                  padding: "16px 36px", 
                  background: COLORS.navy, 
                  color: "white", 
                  fontSize: "1rem", 
                  fontWeight: 700, 
                  borderRadius: 12, 
                  border: "none", 
                  cursor: "pointer", 
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  gap: 12
                }}
                onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 10px 20px rgba(10, 31, 68, 0.2)"; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <FiUpload /> Upload Resume
              </button>
              <button
                onClick={() => navigate("/jobs")}
                style={{ 
                  padding: "16px 36px", 
                  background: "transparent", 
                  color: COLORS.navy, 
                  fontSize: "1rem", 
                  fontWeight: 700, 
                  borderRadius: 12, 
                  border: `2px solid ${COLORS.navy}`, 
                  cursor: "pointer", 
                  transition: "all 0.2s" 
                }}
                onMouseOver={(e) => { e.currentTarget.style.background = COLORS.navy; e.currentTarget.style.color = "#fff"; }}
                onMouseOut={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = COLORS.navy; }}
              >
                Browse Jobs
              </button>
            </div>
          </div>

          {/* Hero Right Illustration: Sophisticated Custom SVG Vector */}
          <div style={{ display: "flex", justifyContent: "center", position: "relative" }}>
             <svg width="100%" height="auto" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: "drop-shadow(0 40px 80px rgba(0,0,0,0.08))", maxWidth: 600 }}>
                <rect x="50" y="380" width="400" height="12" rx="6" fill={COLORS.border} />
                <rect x="100" y="392" width="10" height="40" rx="4" fill={COLORS.border} />
                <rect x="390" y="392" width="10" height="40" rx="4" fill={COLORS.border} />
                <circle cx="250" cy="160" r="45" fill={COLORS.navy} fillOpacity="0.04" />
                <path d="M180 320C180 280 210 250 250 250C290 250 320 280 320 320V380H180V320Z" fill={COLORS.navy} fillOpacity="0.08" />
                <circle cx="250" cy="200" r="35" fill={COLORS.navy} />
                <rect x="190" y="280" width="120" height="85" rx="12" fill={COLORS.white} stroke={COLORS.border} strokeWidth="2" />
                <rect x="200" y="290" width="100" height="55" rx="6" fill={COLORS.bg} />
                <rect x="175" y="365" width="150" height="8" rx="4" fill={COLORS.border} />
                <rect x="360" y="100" width="100" height="60" rx="15" fill={COLORS.white} filter="drop-shadow(0 20px 40px rgba(0,0,0,0.05))" />
                <rect x="375" y="120" width="40" height="6" rx="3" fill={COLORS.accent} />
                <rect x="375" y="132" width="60" height="4" rx="2" fill={COLORS.border} />
                <circle cx="435" cy="120" r="8" fill={COLORS.accent} fillOpacity="0.1" />
                <circle cx="80" cy="120" r="15" fill={COLORS.accent} fillOpacity="0.1" />
                <path d="M75 120L85 120M80 115L80 125" stroke={COLORS.accent} strokeWidth="2" />
                <rect x="60" y="180" width="80" height="50" rx="15" fill={COLORS.white} filter="drop-shadow(0 20px 40px rgba(0,0,0,0.05))" />
                <circle cx="85" cy="205" r="10" fill={COLORS.navy} />
                <rect x="102" y="198" width="25" height="4" rx="2" fill={COLORS.border} />
             </svg>
          </div>

        </div>
      </Section>

      {/* Trust Badges */}
      <div style={{ padding: "40px 0", background: COLORS.white, borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 60, opacity: 0.4, flexWrap: "wrap", alignItems: "center" }}>
            {["Google", "Microsoft", "Amazon", "Tesla", "Nvidia"].map(brand => (
              <span key={brand} style={{ fontSize: "1.4rem", fontWeight: 800 }}>{brand}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <Section style={{ padding: "120px 8%", background: COLORS.white }}>
         <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center", marginBottom: 80 }}>
            <div style={{ fontSize: "0.85rem", fontWeight: 800, color: COLORS.accent, marginBottom: 16, letterSpacing: "2.5px", textTransform: "uppercase" }}>How it Works</div>
            <h2 style={{ fontSize: "3rem", fontWeight: 800, marginBottom: 16 }}>Platform Features</h2>
            <p style={{ color: COLORS.gray, fontSize: "1.1rem", maxWidth: 600, margin: "0 auto" }}>Built for global scale and professional precision in the modern career landscape.</p>
         </div>
         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 32, maxWidth: 1200, margin: "0 auto" }}>
            <FeatureCard icon={<FiSearch />} title="Job Search" desc="Access thousands of roles across the global industry network." />
            <FeatureCard icon={<FiUpload />} title="Profile Setup" desc="Simplified resume processing for rapid recruiter review." />
            <FeatureCard icon={<FiMousePointer />} title="Quick Apply" desc="Simple application process for instant engagement." />
            <FeatureCard icon={<FiShield />} title="Verified Network" desc="Exclusive access to verified market leaders and innovative companies." />
         </div>
      </Section>

      {/* How It Works Section */}
      <Section id="how-it-works" style={{ padding: "120px 8%", background: COLORS.white }}>
         <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 80 }}>
               <h2 style={{ fontSize: "2.8rem", fontWeight: 800, marginBottom: 16 }}>Simple Process</h2>
               <p style={{ color: COLORS.gray, fontSize: "1.1rem" }}>A streamlined approach to global talent hiring.</p>
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))", gap: 60 }}>
               
               {/* Job Seeker Flow */}
               <div style={{ background: COLORS.bg, padding: 48, borderRadius: 32, border: `1px solid ${COLORS.border}` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
                     <div style={{ width: 48, height: 48, borderRadius: 12, background: COLORS.navy, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}><FiUsers /></div>
                     <h3 style={{ fontSize: "1.6rem", fontWeight: 800, margin: 0 }}>For Candidates</h3>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                     <WorkStep number="01" title="Sign Up" desc="Create your profile within our secure network." icon={<FiCheckCircle />} />
                     <WorkStep number="02" title="Upload Resume" desc="Upload your resume for easy skill parsing." icon={<FiUpload />} />
                     <WorkStep number="03" title="Find Jobs" desc="Search thousands of verified listings aligned with your skills." icon={<FiSearch />} />
                     <WorkStep number="04" title="Quick Apply" desc="Apply with a single click and land your next role." icon={<FiBriefcase />} />
                  </div>
               </div>

               {/* Recruiter Flow */}
               <div style={{ background: COLORS.navy, padding: 48, borderRadius: 32, color: "#fff" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
                     <div style={{ width: 48, height: 48, borderRadius: 12, background: COLORS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}><FiShield /></div>
                     <h3 style={{ fontSize: "1.6rem", fontWeight: 800, margin: 0 }}>For Employers</h3>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                     <WorkStep number="01" title="Register Company" desc="Register your organization as a APPROVED." icon={<FiShield />} isDark />
                     <WorkStep number="02" title="Post a Job" desc="Post detailed job specifications to our global talent pool." icon={<FiPlus />} isDark />
                     <WorkStep number="03" title="Shortlist Talent" desc="Access filtered candidates and shortlist top talent." icon={<FiTrendingUp />} isDark />
                     <WorkStep number="04" title="Hire Professionals" desc="Make quality hires and scale your innovative teams." icon={<FiCheckCircle />} isDark />
                  </div>
               </div>

            </div>
         </div>
      </Section>

      {/* Featured Roles */}
      <Section style={{ padding: "100px 8%", background: COLORS.bg }}>
         <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60 }}>
               <div>
                  <h2 style={{ fontSize: "2.4rem", fontWeight: 800, marginBottom: 12 }}>Market-Leading Roles</h2>
                  <p style={{ color: COLORS.gray }}>Discover premium opportunities in your sector.</p>
               </div>
               <Link to="/jobs" style={{ borderBottom: `2px solid ${COLORS.accent}`, color: COLORS.accent, textDecoration: "none", fontWeight: 800, paddingBottom: 4 }}>VIEW ALL LISTINGS</Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: 30 }}>
               {[
                 { t: "Senior React Developer", c: "CloudFront", l: "London, UK", s: "$140k - $170k" },
                 { t: "Product Designer", c: "Linear", l: "San Francisco, CA", s: "$130k - $160k" },
                 { t: "Data Scientist", c: "DeepMind", l: "Remote", s: "$150k - $200k" }
               ].map(j => (
                 <div key={j.t} style={{ background: COLORS.white, padding: 32, borderRadius: 20, border: `1px solid ${COLORS.border}`, transition: "all 0.3s ease" }} onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-5px)"} onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}>
                    <h4 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: 8 }}>{j.t}</h4>
                    <p style={{ color: COLORS.gray, fontSize: "0.9rem", marginBottom: 24 }}>{j.c} • {j.l}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                       <span style={{ fontWeight: 800, color: COLORS.accent }}>{j.s}</span>
                       <button onClick={() => navigate("/jobs")} style={{ background: COLORS.lightGray, border: "none", padding: "8px 16px", borderRadius: 8, fontWeight: 700, fontSize: "0.85rem", cursor: "pointer" }}>Apply Details</button>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </Section>

      {/* Chat Highlight Section */}
      <Section id="chat-feature" style={{ padding: "100px 8%", background: COLORS.white }}>
         <div style={{ maxWidth: 1200, margin: "0 auto", background: `linear-gradient(135deg, ${COLORS.navy} 0%, #0d2a58 100%)`, borderRadius: 40, padding: "80px 60px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: 60, alignItems: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -100, right: -100, width: 300, height: 300, background: "rgba(59, 130, 246, 0.1)", borderRadius: "50%", filter: "blur(60px)" }}></div>
            
            <div style={{ position: "relative", zIndex: 10 }}>
               <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                  <FiMessageSquare style={{ color: COLORS.accent, fontSize: "1.5rem" }} />
                  <span style={{ fontSize: "0.85rem", fontWeight: 800, color: COLORS.accent, letterSpacing: "1.5px", textTransform: "uppercase" }}>Messaging Center</span>
               </div>
               <h2 style={{ fontSize: "2.8rem", fontWeight: 800, color: "#fff", marginBottom: 24, lineHeight: 1.1 }}>Direct Communication. Enabled.</h2>
               <p style={{ color: "#94A3B8", fontSize: "1.15rem", lineHeight: 1.8, marginBottom: 32 }}>
                  When a candidate is shortlisted, direct messaging are automatically enabled, facilitating easy communication between recruiters and top talent.
               </p>
               <div style={{ display: "flex", alignItems: "center", gap: 16, color: COLORS.accent, fontWeight: 800, fontSize: "1rem" }}>
                  <FiCheckCircle /> Integrated Messaging Feature
               </div>
            </div>

            {/* Visual Chat Mockup */}
            <div style={{ position: "relative", zIndex: 10 }}>
               <div style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, padding: 32, boxShadow: "0 40px 60px rgba(0,0,0,0.2)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                     <ChatMessage side="left" sender="Recruiter" text="Congratulations Alex! Your profile has been shortlisted. Are you available for a brief call tomorrow?" />
                     <ChatMessage side="right" sender="Candidate" text="Thank you! I'm available at 10:00 AM. I have updated my resume in the portal." />
                     <div style={{ display: "flex", gap: 8, alignItems: "center", color: COLORS.accent, fontSize: "0.8rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "1px", alignSelf: "center", marginTop: 12 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.accent, animation: "pulse 1.5s infinite" }}></div>
                        Direct Chat Active
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </Section>

      {/* Platform Stats */}
      <Section style={{ padding: "80px 8%", background: COLORS.navy, color: COLORS.white, textAlign: "center" }}>
         <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40 }}>
            <Stat value="14,000+" label="Global Openings" />
            <Stat value="2,400+" label="Verified Recruiters" />
            <Stat value="98%" label="Hiring Efficiency" />
         </div>
      </Section>

      {/* Call to Action Section */}
      <Section id="final-cta" style={{ padding: "0 8% 100px", background: COLORS.white }}>
         <div style={{ maxWidth: 1200, margin: "0 auto", background: COLORS.navy, borderRadius: 40, padding: "100px 40px", textAlign: "center", position: "relative", overflow: "hidden", color: "#fff" }}>
            
            {/* Subtle Grid Pattern Overlay */}
            <div style={{ position: "absolute", inset: 0, opacity: 0.05, pointerEvents: "none" }}>
               <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <pattern id="cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                     <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#fff" strokeWidth="1"/>
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#cta-grid)" />
               </svg>
            </div>

            <div style={{ position: "relative", zIndex: 10 }}>
               <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 3.5rem)", fontWeight: 800, marginBottom: 24, lineHeight: 1.1 }}>Start Your Career Journey Today</h2>
               <p style={{ color: "#94A3B8", fontSize: "1.2rem", maxWidth: 600, margin: "0 auto 48px", lineHeight: 1.6 }}>Join the world's most innovative organizations and take the next step in your career.</p>
               
               <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
                  <button onClick={() => navigate("/register/user")} style={{ padding: "18px 48px", background: COLORS.accent, border: "none", borderRadius: 12, color: "#fff", fontWeight: 800, cursor: "pointer", fontSize: "1.1rem", transition: "transform 0.2s" }} onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-4px)"} onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}>Register Now</button>
                  <button onClick={() => navigate("/jobs")} style={{ padding: "18px 48px", background: "transparent", border: "2px solid rgba(255,255,255,0.2)", borderRadius: 12, color: "#fff", fontWeight: 800, cursor: "pointer", fontSize: "1.1rem" }}>Browse Jobs</button>
               </div>
            </div>
         </div>
      </Section>

      {/* Testimonials Section */}
      <Section id="testimonials" style={{ padding: "100px 8%", background: COLORS.bg }}>
         <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center", marginBottom: 60 }}>
            <h2 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: 16 }}>Network Success Stories</h2>
            <p style={{ color: COLORS.gray, fontSize: "1.1rem" }}>Listen to the professionals who advanced their careers with us.</p>
         </div>
         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32, maxWidth: 1200, margin: "0 auto" }}>
            <TestimonialCard 
              quote="The network allowed me to transition into a Lead Designer role at a top-tier tech firm within weeks of uploading my resume."
              author="Alex Rivers"
              role="Lead UI/UX Designer"
              initial="A"
            />
            <TestimonialCard 
              quote="As a recruiter, the quality of talent on this platform is unmatched. The verification protocols ensure we only see the best candidates."
              author="Sarah Jenkins"
              role="Senior Talent Partner"
              initial="S"
            />
            <TestimonialCard 
              quote="The chat feature makes communication seamless and professional. It's the best job portal experience I've had in 10 years."
              author="Marcus Chen"
              role="Staff Software Engineer"
              initial="M"
            />
         </div>
      </Section>

      <footer id="contact" style={{ padding: "100px 8% 40px", background: COLORS.navy, color: "#fff", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 60, marginBottom: 80 }}>
              
              {/* About Section */}
              <div>
                 <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: COLORS.accent, marginBottom: 24 }}>JobPortal</h2>
                 <p style={{ color: "#94A3B8", lineHeight: 1.7, fontSize: "0.95rem", marginBottom: 32 }}>
                    Advancing the global professional landscape through secure, premium talent acquisition protocols and strategic career alignment.
                 </p>
                 <div style={{ display: "flex", gap: 20 }}>
                    <SocialIcon icon={<FiLinkedin />} />
                    <SocialIcon icon={<FiTwitter />} />
                    <SocialIcon icon={<FiGithub />} />
                    <SocialIcon icon={<FiInstagram />} />
                 </div>
              </div>

              {/* Quick Links Section */}
              <div>
                 <h5 style={{ fontWeight: 800, textTransform: "uppercase", fontSize: "0.75rem", color: "#fff", marginBottom: 32, letterSpacing: "2px" }}>Quick Links</h5>
                 <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <FooterLink text="Browse Jobs" to="/jobs" />
                    <FooterLink text="Dashboard" to="/dashboard" />
                    <FooterLink text="About Us" to="/about-us" />
                    <FooterLink text="Register" to="/register/user" />
                 </div>
              </div>

              {/* Contact Section */}
              <div>
                 <h5 style={{ fontWeight: 800, textTransform: "uppercase", fontSize: "0.75rem", color: "#fff", marginBottom: 32, letterSpacing: "2px" }}>Contact Information</h5>
                 <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <ContactItem icon={<FiMail />} text="support@jobportal.com" />
                    <ContactItem icon={<FiPhone />} text="+1 (415) JOB-PORTAL" />
                    <ContactItem icon={<FiMapPin />} text="Corporate HQ, Silicon Valley, CA" />
                 </div>
              </div>

           </div>
           
           <div style={{ padding: "50px 0 0", borderTop: "1px solid rgba(255,255,255,0.05)", textAlign: "center", color: "#64748B", fontSize: "0.85rem", fontWeight: 700 }}>
              © {new Date().getFullYear()} JobPortal. All rights reserved.
           </div>
        </div>
      </footer>
    </div>
  );
}

function SocialIcon({ icon }) {
  return (
    <a href="#" style={{ color: "#fff", fontSize: "1.2rem", transition: "color 0.2s", opacity: 0.7 }} onMouseOver={(e) => e.currentTarget.style.color = COLORS.accent} onMouseOut={(e) => e.currentTarget.style.color = "#fff"}>
      {icon}
    </a>
  );
}

function FooterLink({ text, to }) {
  return (
    <Link to={to} style={{ color: "#94A3B8", textDecoration: "none", fontWeight: 600, fontSize: "0.95rem", transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = "#fff"} onMouseOut={(e) => e.currentTarget.style.color = "#94A3B8"}>
      {text}
    </Link>
  );
}

function ContactItem({ icon, text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#94A3B8" }}>
       <div style={{ color: COLORS.accent, fontSize: "1.1rem" }}>{icon}</div>
       <span style={{ fontSize: "0.95rem", fontWeight: 600 }}>{text}</span>
    </div>
  );
}

function TestimonialCard({ quote, author, role, initial }) {
  return (
    <div style={{ 
      background: COLORS.white, 
      padding: 40, 
      borderRadius: 24, 
      border: `1px solid ${COLORS.border}`, 
      textAlign: "left",
      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02)",
      transition: "all 0.3s ease"
    }} onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.borderColor = COLORS.accent; }} onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = COLORS.border; }}>
       <div style={{ color: COLORS.accent, fontSize: "2rem", marginBottom: 20 }}>"</div>
       <p style={{ color: COLORS.navy, fontSize: "1.05rem", lineHeight: 1.7, marginBottom: 32, fontStyle: "italic" }}>{quote}</p>
       <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.navy, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "0.9rem" }}>{initial}</div>
          <div>
             <h4 style={{ fontSize: "1rem", fontWeight: 800, color: COLORS.navy, margin: 0 }}>{author}</h4>
             <p style={{ fontSize: "0.85rem", color: COLORS.gray, margin: 0 }}>{role}</p>
          </div>
       </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div style={{ 
      background: COLORS.white, 
      padding: "50px 40px", 
      borderRadius: 32, 
      border: `1px solid ${COLORS.border}`, 
      boxShadow: "0 10px 30px rgba(0,0,0,0.02)", 
      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }} onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-12px)"; e.currentTarget.style.boxShadow = "0 30px 60px rgba(0,0,0,0.08)"; e.currentTarget.style.borderColor = COLORS.accent; }} onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.02)"; e.currentTarget.style.borderColor = COLORS.border; }}>
       
       <div style={{ 
         width: 80, 
         height: 80, 
         background: `${COLORS.accent}12`, 
         borderRadius: 20, 
         display: "flex", 
         alignItems: "center", 
         justifyContent: "center",
         marginBottom: 32,
         fontSize: "2.4rem",
         color: COLORS.accent,
         transition: "all 0.3s ease"
       }}>
          {icon}
       </div>

       <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: COLORS.navy, marginBottom: 16 }}>{title}</h3>
       <p style={{ color: COLORS.gray, fontSize: "1rem", lineHeight: 1.7, margin: 0 }}>{desc}</p>
    </div>
  );
}

function ChatMessage({ side, sender, text }) {
  const isRight = side === "right";
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: isRight ? "flex-end" : "flex-start", maxWidth: "85%", alignSelf: isRight ? "flex-end" : "flex-start" }}>
       <span style={{ fontSize: "0.65rem", fontWeight: 800, color: COLORS.accent, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 6 }}>{sender}</span>
       <div style={{ background: isRight ? COLORS.accent : "rgba(255,255,255,0.05)", color: "#fff", padding: "14px 18px", borderRadius: isRight ? "16px 16px 2px 16px" : "16px 16px 16px 2px", fontSize: "0.9rem", lineHeight: 1.5, border: isRight ? "none" : "1px solid rgba(255,255,255,0.1)" }}>
          {text}
       </div>
    </div>
  );
}

function WorkStep({ number, title, desc, icon, isDark }) {
  return (
    <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
       <div style={{ position: "relative" }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: isDark ? "rgba(255,255,255,0.1)" : COLORS.white, color: isDark ? COLORS.accent : COLORS.navy, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", boxShadow: isDark ? "none" : "0 4px 12px rgba(0,0,0,0.05)", border: isDark ? "1px solid rgba(255,255,255,0.1)" : "none" }}>{icon}</div>
          <span style={{ position: "absolute", top: -10, left: -10, background: isDark ? COLORS.white : COLORS.navy, color: isDark ? COLORS.navy : "#fff", width: 22, height: 22, borderRadius: "50%", fontSize: "0.7rem", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{number}</span>
       </div>
       <div>
          <h4 style={{ fontSize: "1.15rem", fontWeight: 800, color: isDark ? "#fff" : COLORS.navy, marginBottom: 8, margin: 0 }}>{title}</h4>
          <p style={{ fontSize: "0.95rem", color: isDark ? "#94A3B8" : COLORS.gray, lineHeight: 1.6, margin: 0 }}>{desc}</p>
       </div>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div>
       <div style={{ fontSize: "3rem", fontWeight: 800, marginBottom: 8 }}>{value}</div>
       <div style={{ color: "#94A3B8", textTransform: "uppercase", fontSize: "0.8rem", fontWeight: 800, letterSpacing: "2px" }}>{label}</div>
    </div>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
       <h5 style={{ fontWeight: 800, textTransform: "uppercase", fontSize: "0.75rem", color: COLORS.gray, marginBottom: 20 }}>{title}</h5>
       <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {links.map(l => <a key={l} href="#" style={{ color: COLORS.navy, textDecoration: "none", fontWeight: 600, fontSize: "0.9rem" }}>{l}</a>)}
       </div>
    </div>
  );
}

