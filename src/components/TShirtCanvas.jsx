import React from "react";
import { useTShirt } from "../context/TShirtContext";
import { useTheme } from "../context/ThemeContext";
import {
  Shirt,
  BarChart2,
  Type,
  Blend,
  AlignCenter,
  Pipette,
} from "lucide-react";

// ── SVG T-Shirt Component ─────────────────────────────────────────────
const TShirtSVG = ({ color, textContent, textStyle }) => {
  const tshirtColors = {
    black: "#1a1a1a",
    white: "#f5f5f5",
    navy: "#1e3a8a",
    purple: "#7c3aed",
    blue: "#2563eb",
    gray: "#6b7280",
  };

  const fillColor = tshirtColors[color] || tshirtColors.black;
  const shadowColor = color === "white" ? "#d1d5db" : "#000000";

  return (
    <svg
      viewBox="0 0 400 450"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="8"
            floodColor={shadowColor}
            floodOpacity="0.3"
          />
        </filter>

        <linearGradient
          id="shirtGrad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor={fillColor} stopOpacity="1" />
          <stop offset="100%" stopColor={fillColor} stopOpacity="0.85" />
        </linearGradient>

        <linearGradient
          id="highlight"
          x1="0%"
          y1="0%"
          x2="50%"
          y2="100%"
        >
          <stop offset="0%" stopColor="white" stopOpacity="0.15" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>

        <clipPath id="shirtClip">
          <path d="M 80 60 L 20 160 L 90 180 L 90 400 L 310 400 L 310 180 L 380 160 L 320 60 Q 270 40 250 80 Q 230 110 200 115 Q 170 110 150 80 Q 130 40 80 60 Z" />
        </clipPath>
      </defs>

      {/* T-Shirt Body */}
      <g filter="url(#shadow)">
        {/* Main Shirt Shape */}
        <path
          d="M 80 60 L 20 160 L 90 180 L 90 400 L 310 400 L 310 180 L 380 160 L 320 60 Q 270 40 250 80 Q 230 110 200 115 Q 170 110 150 80 Q 130 40 80 60 Z"
          fill="url(#shirtGrad)"
          stroke={
            color === "white"
              ? "#e5e7eb"
              : "rgba(255,255,255,0.1)"
          }
          strokeWidth="1"
        />

        {/* Highlight Overlay */}
        <path
          d="M 80 60 L 20 160 L 90 180 L 90 300 L 200 300 L 200 115 Q 170 110 150 80 Q 130 40 80 60 Z"
          fill="url(#highlight)"
          clipPath="url(#shirtClip)"
        />

        {/* Collar */}
        <path
          d="M 150 80 Q 170 110 200 115 Q 230 110 250 80"
          fill="none"
          stroke={
            color === "white"
              ? "rgba(0,0,0,0.2)"
              : "rgba(255,255,255,0.3)"
          }
          strokeWidth="2"
        />

        {/* Sleeve Seam Left */}
        <line
          x1="80" y1="60" x2="90" y2="180"
          stroke={
            color === "white"
              ? "rgba(0,0,0,0.1)"
              : "rgba(255,255,255,0.1)"
          }
          strokeWidth="1"
        />

        {/* Sleeve Seam Right */}
        <line
          x1="320" y1="60" x2="310" y2="180"
          stroke={
            color === "white"
              ? "rgba(0,0,0,0.1)"
              : "rgba(255,255,255,0.1)"
          }
          strokeWidth="1"
        />
      </g>

      {/* Custom Text on Shirt */}
      <foreignObject
        x="110"
        y="180"
        width="180"
        height="180"
        clipPath="url(#shirtClip)"
      >
        <div
          xmlns="http://www.w3.org/1999/xhtml"
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent:
              textStyle.textAlign === "left"
                ? "flex-start"
                : textStyle.textAlign === "right"
                ? "flex-end"
                : "center",
            padding: "8px",
          }}
        >
          <p
            style={{
              fontFamily: '"Times New Roman", Times, serif',
              fontSize: `${Math.min(textStyle.fontSize, 28)}px`,
              color: textStyle.color,
              fontWeight: textStyle.fontWeight,
              fontStyle: textStyle.fontStyle,
              textDecoration: textStyle.textDecoration,
              textAlign: textStyle.textAlign,
              wordBreak: "break-word",
              lineHeight: "1.3",
              maxWidth: "160px",
              margin: 0,
            }}
          >
            {textContent}
          </p>
        </div>
      </foreignObject>
    </svg>
  );
};

// ── Main TShirtCanvas Component ───────────────────────────────────────
const TShirtCanvas = () => {
  const { isDark } = useTheme();
  const {
    customText,
    fontSize,
    fontStyle,
    textDecoration,
    fontWeight,
    textAlign,
    textColor,
    tshirtColor,
    TSHIRT_COLORS,
    setTshirtColor,
  } = useTShirt();

  const textStyle = {
    fontSize,
    color: textColor,
    fontWeight,
    fontStyle,
    textDecoration,
    textAlign,
  };

  // Live Stats Data
  const stats = [
    {
      icon: <Type size={13} />,
      label: "Font Size",
      value: `${fontSize}px`,
    },
    {
      icon: <Blend size={13} />,
      label: "Style",
      value:
        fontWeight === "bold"
          ? "Bold"
          : fontStyle === "italic"
          ? "Italic"
          : textDecoration === "underline"
          ? "Underline"
          : "Normal",
    },
    {
      icon: <AlignCenter size={13} />,
      label: "Alignment",
      value:
        textAlign.charAt(0).toUpperCase() + textAlign.slice(1),
    },
    {
      icon: <Pipette size={13} />,
      label: "Text Color",
      value: textColor.toUpperCase(),
      colorDot: textColor,
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1.25rem",
        width: "100%",
      }}
    >
      {/* ── Canvas Card ── */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "28rem",
          borderRadius: "1.5rem",
          overflow: "hidden",
          padding: "1.5rem",
          transition: "all 0.3s ease",
          backgroundColor: isDark
            ? "rgba(255,255,255,0.03)"
            : "rgba(255,255,255,0.8)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: isDark
            ? "1px solid rgba(255,255,255,0.08)"
            : "1px solid rgba(229,231,235,0.8)",
          boxShadow: isDark
            ? "0 0 40px rgba(59,130,246,0.15), 0 8px 32px rgba(0,0,0,0.3)"
            : "0 8px 32px rgba(59,130,246,0.08)",
        }}
      >
        {/* Background Dot Pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.04,
            backgroundImage: `
              radial-gradient(circle at 25% 25%, #2563EB 1px, transparent 1px),
              radial-gradient(circle at 75% 75%, #7C3AED 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            pointerEvents: "none",
          }}
        />

        {/* T-Shirt SVG */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div style={{ width: "18rem", height: "20rem" }}>
            <TShirtSVG
              color={tshirtColor}
              textContent={customText}
              textStyle={textStyle}
            />
          </div>
        </div>

        {/* Color Label */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            textAlign: "center",
            marginTop: "0.5rem",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.375rem",
              fontSize: "0.75rem",
              padding: "0.25rem 0.875rem",
              borderRadius: "9999px",
              fontWeight: 500,
              backgroundColor: isDark
                ? "rgba(255,255,255,0.08)"
                : "#f3f4f6",
              color: isDark ? "#d1d5db" : "#4b5563",
              border: isDark
                ? "1px solid rgba(255,255,255,0.1)"
                : "1px solid #e5e7eb",
            }}
          >
            <Shirt size={12} />
            {TSHIRT_COLORS[tshirtColor]?.label}
          </span>
        </div>
      </div>

      {/* ── T-Shirt Color Picker ── */}
      <div
        style={{
          width: "100%",
          maxWidth: "28rem",
          borderRadius: "1rem",
          padding: "1rem 1.25rem",
          backgroundColor: isDark
            ? "rgba(255,255,255,0.03)"
            : "rgba(255,255,255,0.8)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: isDark
            ? "1px solid rgba(255,255,255,0.08)"
            : "1px solid rgba(229,231,235,0.8)",
          boxShadow: isDark
            ? "0 4px 20px rgba(0,0,0,0.2)"
            : "0 4px 20px rgba(59,130,246,0.05)",
        }}
      >
        {/* Section Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "0.875rem",
          }}
        >
          <Shirt
            size={13}
            style={{ color: "#3b82f6", flexShrink: 0 }}
          />
          <p
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: isDark ? "#6b7280" : "#9ca3af",
              margin: 0,
            }}
          >
            T-Shirt Color
          </p>
        </div>

        {/* Color Buttons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            justifyContent: "center",
          }}
        >
          {Object.entries(TSHIRT_COLORS).map(([key, colorData]) => (
            <button
              key={key}
              onClick={() => setTshirtColor(key)}
              title={colorData.label}
              style={{
                position: "relative",
                width: "2.75rem",
                height: "2.75rem",
                borderRadius: "50%",
                backgroundColor: colorData.hex,
                border:
                  tshirtColor === key
                    ? "2.5px solid #60a5fa"
                    : isDark
                    ? "2px solid rgba(255,255,255,0.15)"
                    : "2px solid #d1d5db",
                cursor: "pointer",
                transition: "all 0.25s ease",
                transform:
                  tshirtColor === key ? "scale(1.15)" : "scale(1)",
                boxShadow:
                  tshirtColor === key
                    ? "0 0 0 3px rgba(96,165,250,0.25), 0 0 20px rgba(59,130,246,0.4)"
                    : "0 2px 8px rgba(0,0,0,0.15)",
              }}
              onMouseEnter={(e) => {
                if (tshirtColor !== key) {
                  e.currentTarget.style.transform = "scale(1.1) translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 20px rgba(59,130,246,0.3)";
                }
              }}
              onMouseLeave={(e) => {
                if (tshirtColor !== key) {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 8px rgba(0,0,0,0.15)";
                }
              }}
            >
              {tshirtColor === key && (
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color:
                      key === "white" || key === "gray"
                        ? "#000000"
                        : "#ffffff",
                    fontSize: "0.875rem",
                    fontWeight: 700,
                  }}
                >
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Color Name Row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.375rem",
            justifyContent: "center",
            marginTop: "0.75rem",
          }}
        >
          {Object.entries(TSHIRT_COLORS).map(([key, colorData]) => (
            <span
              key={key}
              style={{
                fontSize: "0.65rem",
                padding: "0.15rem 0.5rem",
                borderRadius: "9999px",
                fontWeight: tshirtColor === key ? 700 : 400,
                color:
                  tshirtColor === key
                    ? "#60a5fa"
                    : isDark
                    ? "#4b5563"
                    : "#9ca3af",
                backgroundColor:
                  tshirtColor === key
                    ? "rgba(59,130,246,0.1)"
                    : "transparent",
                border:
                  tshirtColor === key
                    ? "1px solid rgba(59,130,246,0.3)"
                    : "1px solid transparent",
                transition: "all 0.2s ease",
              }}
            >
              {colorData.label}
            </span>
          ))}
        </div>
      </div>

      {/* ── Live Preview Stats ── */}
      <div
        style={{
          width: "100%",
          maxWidth: "28rem",
          borderRadius: "1rem",
          padding: "1rem 1.25rem",
          backgroundColor: isDark
            ? "rgba(255,255,255,0.03)"
            : "rgba(255,255,255,0.8)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: isDark
            ? "1px solid rgba(255,255,255,0.08)"
            : "1px solid rgba(229,231,235,0.8)",
          boxShadow: isDark
            ? "0 4px 20px rgba(0,0,0,0.2)"
            : "0 4px 20px rgba(59,130,246,0.05)",
        }}
      >
        {/* Section Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "0.875rem",
          }}
        >
          <BarChart2
            size={13}
            style={{ color: "#3b82f6", flexShrink: 0 }}
          />
          <p
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: isDark ? "#6b7280" : "#9ca3af",
              margin: 0,
            }}
          >
            Live Preview Stats
          </p>
        </div>

        {/* Stats Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0.625rem",
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              style={{
                borderRadius: "0.75rem",
                padding: "0.75rem",
                textAlign: "center",
                backgroundColor: isDark
                  ? "rgba(255,255,255,0.04)"
                  : "#f9fafb",
                border: isDark
                  ? "1px solid rgba(255,255,255,0.07)"
                  : "1px solid #f3f4f6",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor =
                  "rgba(59,130,246,0.3)";
                e.currentTarget.style.boxShadow =
                  "0 0 15px rgba(59,130,246,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = isDark
                  ? "rgba(255,255,255,0.07)"
                  : "#f3f4f6";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Icon + Label */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.25rem",
                  color: "#3b82f6",
                  marginBottom: "0.375rem",
                }}
              >
                {stat.icon}
                <span
                  style={{
                    fontSize: "0.65rem",
                    color: isDark ? "#6b7280" : "#9ca3af",
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </span>
              </div>

              {/* Value */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.375rem",
                }}
              >
                {stat.colorDot && (
                  <div
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      backgroundColor: stat.colorDot,
                      border: "1.5px solid rgba(255,255,255,0.3)",
                      flexShrink: 0,
                    }}
                  />
                )}
                <p
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    color: isDark ? "#e5e7eb" : "#1f2937",
                    margin: 0,
                    fontFamily: "monospace",
                  }}
                >
                  {stat.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TShirtCanvas;