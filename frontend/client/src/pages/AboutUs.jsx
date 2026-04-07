import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiTarget, FiUsers, FiAward, FiArrowRight } from "react-icons/fi";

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
function Section({ children, style = {} }) {
  const ref = useFadeIn();
  return (
    <div
      ref={ref}
      style={{
        opacity: 0,
        transform: "translateY(20px)",
        transition: "all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default function AboutUs() {
  const navigate = useNavigate();

  return (
    <div style={{ backgroundColor: COLORS.white, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy, overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

      {/* Hero Section */}
      <section style={{ position: "relative", minHeight: "60vh", display: "flex", alignItems: "center", background: `linear-gradient(135deg, ${COLORS.navy} 0%, #0c2b5e 100%)`, color: COLORS.white, padding: "0 5%" }}>
        <Section style={{ maxWidth: 900, position: "relative", zIndex: 10 }}>
           <h1 style={{ fontSize: "clamp(3rem, 7vw, 4.5rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: 24 }}>
             The Bridge between <span style={{ color: COLORS.accent }}>Top Talent</span> and Opportunity.
           </h1>
           <p style={{ fontSize: "1.25rem", color: "#cbd5e1", maxWidth: 700, lineHeight: 1.6 }}>
             At JobPortal, we facilitate the world's most meaningful professional connections. 
             Connecting top-tier talent with the organizations redefining their industries.
           </p>
        </Section>
      </section>

      {/* Narrative Section */}
      <section style={{ padding: "120px 5%", background: COLORS.white }}>
         <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 100, alignItems: "center" }}>
            <Section>
               <span style={{ fontSize: "0.85rem", fontWeight: 800, color: COLORS.accent, background: "#EBF5FF", padding: "6px 16px", borderRadius: 50, marginBottom: 24, display: "inline-block" }}>OUR MISSION</span>
               <h2 style={{ fontSize: "3rem", fontWeight: 800, marginBottom: 32, lineHeight: 1.1 }}>Humanizing the search for excellence.</h2>
               <p style={{ fontSize: "1.15rem", lineHeight: 1.8, color: COLORS.gray, marginBottom: 32 }}>
                 Work should be a source of purpose and growth. Our platform bridges the gap between sophisticated search technology and deep human empathy.
               </p>
               <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: COLORS.gray }}>
                 Empowering job seekers to find environments where they can truly thrive and helping employers find the missing pieces to their high-performance puzzles.
               </p>
            </Section>
            <Section>
               <div style={{ position: "relative", borderRadius: 24, overflow: "hidden", boxShadow: "0 40px 80px -20px rgba(0,0,0,0.15)" }}>
                  <img src="/about_hero.png" alt="Office environment" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
               </div>
            </Section>
         </div>
      </section>

      {/* Values Section */}
      <section style={{ padding: "100px 5%", background: COLORS.bg, borderTop: `1px solid ${COLORS.border}` }}>
         <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <Section style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 80px" }}>
               <h2 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: 16 }}>The Core Pillars</h2>
               <p style={{ color: COLORS.gray, fontSize: "1.1rem" }}>Our commitment to quality, transparency, and results.</p>
            </Section>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 40 }}>
               {[
                 { icon: <FiTarget />, title: "Precision Matching", desc: "Our proprietary algorithms ensure you see roles that actually fit your career trajectory." },
                 { icon: <FiUsers />, title: "Trusted Network", desc: "We vet every company and every listing to maintain the highest standard of professional safety." },
                 { icon: <FiAward />, title: "Quality Over Quantity", desc: "We focus on premium roles from established market leaders and high-growth innovators." }
               ].map(pillar => (
                 <Section key={pillar.title} style={{ padding: 48, background: COLORS.white, borderRadius: 24, border: `1px solid ${COLORS.border}`, boxShadow: "0 10px 30px rgba(0,0,0,0.03)" }}>
                    <div style={{ fontSize: "2.5rem", color: COLORS.accent, marginBottom: 24 }}>{pillar.icon}</div>
                    <h3 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: 16 }}>{pillar.title}</h3>
                    <p style={{ color: COLORS.gray, lineHeight: 1.7 }}>{pillar.desc}</p>
                 </Section>
               ))}
            </div>
         </div>
      </section>

      {/* Final CTA */}
      <section style={{ padding: "120px 5%", textAlign: "center", background: COLORS.navy, color: COLORS.white }}>
         <Section style={{ maxWidth: 700, margin: "0 auto" }}>
            <h2 style={{ fontSize: "3rem", fontWeight: 800, marginBottom: 24 }}>Shape your future.</h2>
            <p style={{ fontSize: "1.2rem", color: "#94A3B8", marginBottom: 40 }}>Join thousands of professionals finding meaningful work on JobPortal.</p>
            <button
               onClick={() => navigate("/jobs")}
               style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "18px 48px", background: COLORS.accent, color: "white", fontSize: "1.1rem", fontWeight: 800, borderRadius: 8, border: "none", cursor: "pointer", transition: "transform 0.2s" }}
               onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; }}
               onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
            >
               Explore Opportunities <FiArrowRight />
            </button>
         </Section>
      </section>

      {/* Footer */}
      <footer style={{ padding: "40px 5%", borderTop: `1px solid rgba(255,255,255,0.05)`, textAlign: "center", background: "#080d1a", color: "#64748B", fontSize: "0.9rem" }}>
         <p>&copy; {new Date().getFullYear()} JobPortal. All rights reserved.</p>
      </footer>
    </div>
  );
}

