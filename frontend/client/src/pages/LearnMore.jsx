import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiTarget, FiStar, FiMapPin, FiArrowRight, FiShield, FiCheckCircle, FiLock, FiMonitor, FiSettings, FiDatabase, FiLayers } from "react-icons/fi";
import { FaRocket } from "react-icons/fa";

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

// ── Fade-in observer ─────────────────────────────────────────────────────────
function useFadeIn(delay = 0) {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        el.style.opacity = "1";
                        el.style.transform = "translateY(0)";
                    }, delay);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [delay]);
    return ref;
}

function FadeIn({ children, delay = 0, style = {}, className = "", as: Tag = "div" }) {
    const ref = useFadeIn(delay);
    return (
        <Tag
            ref={ref}
            className={className}
            style={{
                opacity: 0,
                transform: "translateY(32px)",
                transition: "opacity 0.7s ease, transform 0.7s ease",
                ...style,
            }}
        >
            {children}
        </Tag>
    );
}

// ── Section label pill ───────────────────────────────────────────────────────
function Pill({ children, bg = "#DBEAFE", color = COLORS.accent }) {
    return (
        <span
            style={{
                display: "inline-block",
                background: bg,
                color: color,
                borderRadius: 999,
                padding: "6px 20px",
                fontSize: "0.75rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 20,
            }}
        >
            {children}
        </span>
    );
}

function SectionHeading({ pill, title, subtitle, light = false }) {
    return (
        <div style={{ textAlign: "center", marginBottom: 60 }}>
            <Pill bg={light ? "rgba(255,255,255,0.15)" : "#DBEAFE"} color={light ? COLORS.white : COLORS.accent}>{pill}</Pill>
            <h2
                style={{
                    fontSize: "clamp(2rem, 5vw, 2.8rem)",
                    fontWeight: 800,
                    color: light ? COLORS.white : COLORS.navy,
                    margin: "0 0 16px",
                    lineHeight: 1.1,
                }}
            >
                {title}
            </h2>
            {subtitle && (
                <p
                    style={{
                        color: light ? "rgba(255,255,255,0.75)" : COLORS.gray,
                        fontSize: "1.1rem",
                        maxWidth: 700,
                        margin: "0 auto",
                        lineHeight: 1.7,
                    }}
                >
                    {subtitle}
                </p>
            )}
        </div>
    );
}

// ══════════════════════════════════════════════════════════════════════════════
// 1. PORTAL OVERVIEW
// ══════════════════════════════════════════════════════════════════════════════
const overviewItems = [
    {
        icon: <FiTarget />,
        title: "Strategic Impact",
        text: "JobPortal is a dedicated career platform that connects ambitious candidates with top employers across industries. We streamline the entire hiring journey from profile creation to final selection.",
    },
    {
        icon: <FaRocket />,
        title: "Our Mission",
        text: "To democratize access to career opportunities by providing every professional with the tools, visibility, and connections they need to secure meaningful employment — regardless of background.",
    },
    {
        icon: <FiStar />,
        title: "Market Vision",
        text: "A world where talent is never overlooked. We envision a future where the right person always finds the right role, powered by smart technology and human-centric design.",
    },
    {
        icon: <FiCheckCircle />,
        title: "Core Objectives",
        text: "Simplify discovery. Reduce time-to-hire. Empower candidates with data-driven insights. Provide recruiters with quality-filtered applicants. Build a trusted, transparent ecosystem.",
    },
];

function PortalOverview() {
    return (
        <section style={{ background: COLORS.white, padding: "100px 5%" }} id="overview">
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <FadeIn>
                    <SectionHeading
                        pill="Corporate Identity"
                        title="Platform Overview"
                        subtitle="Accelerating the Job Portal between global talent and industry opportunity."
                    />
                </FadeIn>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: 32,
                    }}
                >
                    {overviewItems.map(({ icon, title, text }, i) => (
                        <FadeIn key={title} delay={i * 100}>
                            <div
                                style={{
                                    background: COLORS.bg,
                                    borderRadius: 20,
                                    padding: "40px 32px",
                                    height: "100%",
                                    boxSizing: "border-box",
                                    transition: "all 0.3s ease",
                                    cursor: "default",
                                    border: `1px solid ${COLORS.border}`
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "translateY(-8px)";
                                    e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.05)";
                                    e.currentTarget.style.borderColor = COLORS.accent;
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "translateY(0)";
                                    e.currentTarget.style.boxShadow = "none";
                                    e.currentTarget.style.borderColor = COLORS.border;
                                }}
                            >
                                <div
                                    style={{
                                        width: 56,
                                        height: 56,
                                        borderRadius: 14,
                                        background: COLORS.white,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: "1.5rem",
                                        marginBottom: 24,
                                        color: COLORS.accent,
                                        boxShadow: "0 4px 10px rgba(0,0,0,0.03)"
                                    }}
                                >
                                    {icon}
                                </div>
                                <h3
                                    style={{
                                        fontWeight: 800,
                                        color: COLORS.navy,
                                        fontSize: "1.2rem",
                                        marginBottom: 16,
                                    }}
                                >
                                    {title}
                                </h3>
                                <p style={{ color: COLORS.gray, fontSize: "0.95rem", lineHeight: 1.8, margin: 0 }}>
                                    {text}
                                </p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ══════════════════════════════════════════════════════════════════════════════
// 2. WORKFLOW DIAGRAM
// ══════════════════════════════════════════════════════════════════════════════
const workflowSteps = [
    { label: "Register", color: COLORS.navy },
    { label: "profile Upload", color: COLORS.accent },
    { label: "Role Alignment", color: COLORS.navy },
    { label: "Submission", color: COLORS.accent },
    { label: "Vetting", color: COLORS.navy },
    { label: "Protocol Chat", color: COLORS.accent },
    { label: "Acquisition", color: COLORS.navy },
];

function WorkflowDiagram() {
    return (
        <section style={{ background: COLORS.bg, padding: "100px 5%", borderTop: `1px solid ${COLORS.border}` }} id="workflow">
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <FadeIn>
                    <SectionHeading
                        pill="Hiring Workflow"
                        title="Operational Protocols"
                        subtitle="From Registerhronization to secure talent acquisition — every phase optimized."
                    />
                </FadeIn>

                <FadeIn delay={100}>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexWrap: "wrap",
                            gap: 20,
                            paddingBottom: 20,
                        }}
                    >
                        {workflowSteps.map((step, i) => (
                            <div
                                key={step.label}
                                style={{ display: "flex", alignItems: "center", gap: 12 }}
                            >
                                <div
                                    style={{
                                        background: COLORS.white,
                                        borderRadius: 16,
                                        padding: "24px 20px",
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        gap: 12,
                                        minWidth: 130,
                                        boxShadow: "0 4px 15px rgba(0,0,0,0.03)",
                                        border: `1px solid ${COLORS.border}`,
                                        transition: "all 0.3s ease",
                                        cursor: "default",
                                        position: "relative",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = "translateY(-6px)";
                                        e.currentTarget.style.borderColor = step.color;
                                        e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.06)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = "translateY(0)";
                                        e.currentTarget.style.borderColor = COLORS.border;
                                        e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.03)";
                                    }}
                                >
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: -10,
                                            left: "50%",
                                            transform: "translateX(-50%)",
                                            background: step.color,
                                            color: COLORS.white,
                                            width: 24,
                                            height: 24,
                                            borderRadius: "50%",
                                            fontSize: "0.75rem",
                                            fontWeight: 800,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        {i + 1}
                                    </div>
                                    <span
                                        style={{
                                            fontWeight: 800,
                                            color: step.color,
                                            fontSize: "0.9rem",
                                            textAlign: "center",
                                            marginTop: 8
                                        }}
                                    >
                                        {step.label}
                                    </span>
                                </div>
                                {i < workflowSteps.length - 1 && <span style={{ color: COLORS.border, fontSize: "1.5rem", fontWeight: 300 }}>→</span>}
                            </div>
                        ))}
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}

// ══════════════════════════════════════════════════════════════════════════════
// 3. SYSTEM ARCHITECTURE 
// ══════════════════════════════════════════════════════════════════════════════
const archLayers = [
    { icon: <FiMonitor />, title: "Client Layer", desc: "React v18 High-Performance UI Engine", color: COLORS.navy },
    { icon: <FiLayers />, title: "Application Interface", desc: "RESTful Secure API Node Network", color: COLORS.accent },
    { icon: <FiSettings />, title: "Logic Protocol", desc: "Express.js Scalable Backend Services", color: COLORS.navy },
    { icon: <FiDatabase />, title: "Persistence Node", desc: "MongoDB Highly-Available Storage Cluster", color: COLORS.accent },
];

function ArchitectureDiagram() {
    return (
        <section style={{ background: COLORS.white, padding: "100px 5%" }} id="architecture">
            <div style={{ maxWidth: 800, margin: "0 auto" }}>
                <FadeIn>
                    <SectionHeading
                        pill="System Design"
                        title="Architecture profile"
                        subtitle="A premium visualization of the technology stack powering global recruitment."
                    />
                </FadeIn>

                <FadeIn delay={100}>
                    <div
                        style={{
                            background: COLORS.bg,
                            borderRadius: 24,
                            padding: "60px 40px",
                            border: `1px solid ${COLORS.border}`,
                            display: "flex",
                            flexDirection: "column",
                            gap: 20,
                        }}
                    >
                        {archLayers.map((layer, i) => (
                            <div key={layer.title} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                                <div
                                    style={{
                                        background: COLORS.white,
                                        border: `1px solid ${COLORS.border}`,
                                        borderRadius: 16,
                                        padding: "24px 32px",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 24,
                                        width: "100%",
                                        transition: "all 0.3s ease",
                                        cursor: "default",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.borderColor = layer.color;
                                        e.currentTarget.style.transform = "translateX(10px)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.borderColor = COLORS.border;
                                        e.currentTarget.style.transform = "translateX(0)";
                                    }}
                                >
                                    <div style={{ width: 48, height: 48, borderRadius: 12, background: layer.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", flexShrink: 0 }}>
                                        {layer.icon}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 800, color: COLORS.navy, fontSize: "1.1rem" }}>{layer.title}</div>
                                        <div style={{ color: COLORS.gray, fontSize: "0.9rem" }}>{layer.desc}</div>
                                    </div>
                                    <div style={{ marginLeft: "auto", fontSize: "0.75rem", fontWeight: 800, color: COLORS.border }}>LAYER.0{i+1}</div>
                                </div>
                                {i < archLayers.length - 1 && <div style={{ width: 1, height: 20, background: COLORS.border }}></div>}
                            </div>
                        ))}
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}

// ══════════════════════════════════════════════════════════════════════════════
// 4. KEY BENEFITS
// ══════════════════════════════════════════════════════════════════════════════
const benefitGroups = [
    { group: "For Candidates", color: COLORS.navy, points: ["Global Role Discovery", "Integrated profile Builder", "Real-time Tracker", "Verification"] },
    { group: "For Recruiters", color: COLORS.accent, points: ["Vetted Candidate Pool", "Analytical Management", "Direct Protocol Chat", "Security Audit Logs"] },
    { group: "System Trust", color: COLORS.navy, points: ["JWT Security Protocol", "Data Encryption Node", "Privacy Compliance", "High-Availability Engine"] },
];

function KeyBenefits() {
    return (
        <section style={{ background: COLORS.bg, padding: "100px 5%", borderTop: `1px solid ${COLORS.border}` }} id="benefits">
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <FadeIn>
                    <SectionHeading pill="Impact Metrics" title="Network Benefits" subtitle="Engineered to deliver premium value for every ecosystem participant." />
                </FadeIn>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32 }}>
                    {benefitGroups.map(({ group, color, points }, i) => (
                        <FadeIn key={group} delay={i * 100}>
                            <div style={{ background: COLORS.white, borderRadius: 24, padding: "48px 40px", border: `1px solid ${COLORS.border}`, height: "100%", boxSizing: "border-box" }}>
                                <h3 style={{ fontWeight: 800, color: color, fontSize: "1.4rem", marginBottom: 32, display: "flex", alignItems: "center", gap: 12 }}>
                                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: color }}></span> {group}
                                </h3>
                                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                                    {points.map(pt => (
                                        <div key={pt} style={{ display: "flex", gap: 16, alignItems: "center", color: COLORS.navy, fontWeight: 600, fontSize: "1rem" }}>
                                            <FiCheckCircle style={{ color: COLORS.accent, flexShrink: 0 }} /> {pt}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
export default function LearnMore() {
    const navigate = useNavigate();

    return (
        <div style={{ backgroundColor: COLORS.white, minHeight: "100vh", fontFamily: "'Outfit', sans-serif", color: COLORS.navy }}>
            <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />

            {/* Sub-Hero */}
            <section style={{ background: `linear-gradient(135deg, ${COLORS.navy} 0%, #0c2b5e 100%)`, padding: "140px 5%", color: COLORS.white, textAlign: "center" }}>
                <FadeIn>
                    <Pill bg="rgba(255,255,255,0.1)" color="#fff">About Us</Pill>
                    <h1 style={{ fontSize: "clamp(3rem, 7vw, 4.5rem)", fontWeight: 800, marginBottom: 24, lineHeight: 1.1 }}>Beyond Recruitment. <br/><span style={{ color: COLORS.accent }}>Expert Hiring.</span></h1>
                    <p style={{ fontSize: "1.25rem", color: "#94A3B8", maxWidth: 800, margin: "0 auto 48px", lineHeight: 1.7 }}>Comprehensive insights into the protocols, architecture, and mission of the global JobPortal network.</p>
                    <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
                         <button onClick={() => navigate("/register/user")} style={{ padding: "16px 36px", background: COLORS.accent, color: "#fff", border: "none", borderRadius: 12, fontWeight: 800, cursor: "pointer", fontSize: "1.05rem" }}>Initialize Career</button>
                         <button onClick={() => document.getElementById('overview').scrollIntoView({ behavior: 'smooth' })} style={{ padding: "16px 36px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", borderRadius: 12, fontWeight: 800, cursor: "pointer", fontSize: "1.05rem" }}>Explore Intel</button>
                    </div>
                </FadeIn>
            </section>

            <PortalOverview />
            <WorkflowDiagram />
            <ArchitectureDiagram />
            <KeyBenefits />

            {/* Bottom CTA */}
            <section style={{ padding: "100px 5%", textAlign: "center", background: COLORS.white }}>
                <FadeIn>
                    <div style={{ background: COLORS.navy, padding: "80px 40px", borderRadius: 32, color: "#fff", maxWidth: 1000, margin: "0 auto", position: "relative", overflow: "hidden" }}>
                        <FiShield size={200} style={{ position: "absolute", top: -50, right: -50, opacity: 0.05 }} />
                        <h2 style={{ fontSize: "2.8rem", fontWeight: 800, marginBottom: 20 }}>Secure Your Professional Future.</h2>
                        <p style={{ color: "#94A3B8", marginBottom: 48, fontSize: "1.1rem" }}>Join thousands of talented professionals and global market leaders in the trusted JobPortal network.</p>
                        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                            <button onClick={() => navigate("/register/user")} style={{ padding: "18px 48px", background: COLORS.accent, border: "none", borderRadius: 12, color: "#fff", fontWeight: 800, cursor: "pointer", fontSize: "1.1rem" }}>Join as Candidate</button>
                            <button onClick={() => navigate("/register/recruiter")} style={{ padding: "18px 48px", background: "transparent", border: "2px solid #fff", borderRadius: 12, color: "#fff", fontWeight: 800, cursor: "pointer", fontSize: "1.1rem" }}>Partner as Recruiter</button>
                        </div>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
}


