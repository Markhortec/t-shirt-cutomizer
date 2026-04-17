import React from "react";
import { useTheme } from "../context/ThemeContext";
import {
  Palette,
  PenTool,
  AlignCenter,
  Printer,
  Moon,
  Sparkles,
  Shirt,
  Star,
} from "lucide-react";

const Hero = () => {
  const { isDark } = useTheme();

  const features = [
    { icon: <Palette size={14} />, text: "10+ Colors" },
    { icon: <PenTool size={14} />, text: "Font Styles" },
    { icon: <AlignCenter size={14} />, text: "Alignment" },
    { icon: <Printer size={14} />, text: "Print Ready" },
    { icon: <Moon size={14} />, text: "Dark Mode" },
  ];

  return (
    <div
      style={{
        width: "100%",
        padding: "3rem 0",
        textAlign: "center",
        background: isDark
          ? "linear-gradient(135deg, #0B1120 0%, rgba(30,58,138,0.2) 50%, #0B1120 100%)"
          : "linear-gradient(180deg, #EFF6FF 0%, #F5F3FF 100%)",
        borderBottom: isDark
          ? "1px solid rgba(59,130,246,0.1)"
          : "1px solid #e5e7eb",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Decorations */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(37,99,235,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "0 1rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "1.25rem",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.375rem 1rem",
              borderRadius: "9999px",
              fontSize: "0.75rem",
              fontWeight: 600,
              background:
                "linear-gradient(135deg, rgba(37,99,235,0.15), rgba(124,58,237,0.15))",
              border: "1px solid rgba(59,130,246,0.3)",
              color: "#60a5fa",
              backdropFilter: "blur(8px)",
            }}
          >
            <Sparkles
              size={12}
              style={{ color: "#60a5fa" }}
            />
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                backgroundColor: "#60a5fa",
                display: "inline-block",
                animation: "pulse 2s infinite",
              }}
            />
            Premium T-Shirt Customization Studio
            <Star size={12} style={{ color: "#a78bfa" }} />
          </span>
        </div>

        {/* Main Title */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.75rem",
            marginBottom: "0.5rem",
          }}
        >
          <div
            style={{
              padding: "0.75rem",
              borderRadius: "1rem",
              background: "linear-gradient(135deg, #2563EB, #7C3AED)",
              boxShadow:
                "0 0 30px rgba(59,130,246,0.3), 0 0 60px rgba(139,92,246,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Shirt size={28} color="#ffffff" />
          </div>
        </div>

        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 900,
            fontFamily: '"Times New Roman", Times, serif',
            marginBottom: "0.75rem",
            lineHeight: 1.2,
            color: isDark ? "#ffffff" : "#0f172a",
            textShadow: isDark
              ? "0 0 20px rgba(59,130,246,0.5)"
              : "none",
          }}
        >
          Design Your{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Perfect
          </span>{" "}
          T-Shirt
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
            color: isDark ? "#6b7280" : "#6b7280",
            maxWidth: "550px",
            margin: "0 auto",
            lineHeight: 1.6,
          }}
        >
          Customize text, colors, styles & more. Real-time preview with
          professional quality output.
        </p>

        {/* Features Pills with Real Icons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.5rem",
            marginTop: "1.5rem",
          }}
        >
          {features.map((feature, index) => (
            <span
              key={index}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.375rem",
                padding: "0.375rem 0.875rem",
                borderRadius: "9999px",
                fontSize: "0.75rem",
                fontWeight: 500,
                backgroundColor: isDark
                  ? "rgba(255,255,255,0.05)"
                  : "#ffffff",
                color: isDark ? "#9ca3af" : "#4b5563",
                border: isDark
                  ? "1px solid rgba(255,255,255,0.1)"
                  : "1px solid #e5e7eb",
                transition: "all 0.3s ease",
                cursor: "default",
                boxShadow: isDark
                  ? "none"
                  : "0 1px 3px rgba(0,0,0,0.05)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)";
                e.currentTarget.style.color = "#3b82f6";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 0 15px rgba(59,130,246,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = isDark
                  ? "rgba(255,255,255,0.1)"
                  : "#e5e7eb";
                e.currentTarget.style.color = isDark ? "#9ca3af" : "#4b5563";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = isDark
                  ? "none"
                  : "0 1px 3px rgba(0,0,0,0.05)";
              }}
            >
              <span style={{ color: "#3b82f6", display: "flex" }}>
                {feature.icon}
              </span>
              {feature.text}
            </span>
          ))}
        </div>

        {/* Powered By AquaFlow */}
        <div
          style={{
            marginTop: "1.75rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
          }}
        >
          <span
            style={{
              fontSize: "0.7rem",
              color: isDark ? "#374151" : "#d1d5db",
            }}
          >
            Powered by
          </span>
          <span
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ♒ AquaFlow Tech
          </span>
        </div>
      </div>

      {/* Pulse Animation Keyframes */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
      `}</style>
    </div>
  );
};

export default Hero;