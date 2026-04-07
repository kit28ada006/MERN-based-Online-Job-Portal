import React from "react";
import { FiClock, FiEye, FiCheckCircle, FiXCircle } from "react-icons/fi";

const COLORS = {
  navy: "#0A1F44",
  white: "#FFFFFF",
  accent: "#3B82F6",
  gray: "#64748B",
  red: "#EF4444",
  green: "#10B981",
  yellow: "#F59E0B"
};

const STATUS_CONFIG = {
    "Applied": {
        bg: "#F1F5F9",
        color: COLORS.navy,
        border: "#E2E8F0",
        icon: FiClock,
    },
    "Under Review": {
        bg: "#EFF6FF",
        color: COLORS.accent,
        border: "#DBEAFE",
        icon: FiEye,
    },
    "Shortlisted": {
        bg: "#ECFDF5",
        color: COLORS.green,
        border: "#D1FAE5",
        icon: FiCheckCircle,
    },
    "Rejected": {
        bg: "#FEF2F2",
        color: COLORS.red,
        border: "#FEE2E2",
        icon: FiXCircle,
    },
};

export default function StatusBadge({ status }) {
    const config = STATUS_CONFIG[status] || {
        bg: "#F8FAFC",
        color: COLORS.gray,
        border: "#E2E8F0",
        icon: FiClock,
    };
    
    const Icon = config.icon;

    return (
        <span
            style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                borderRadius: 50,
                fontSize: "0.72rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                background: config.bg,
                color: config.color,
                border: `1px solid ${config.border}`,
                width: "fit-content",
                boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
                fontFamily: "'Outfit', sans-serif"
            }}
            title={status}
        >
            <Icon style={{ fontSize: "0.85rem", strokeWidth: 2.5 }} />
            {status}
        </span>
    );
}

