import React from "react";
import { useTShirt } from "../context/TShirtContext";
import { useTheme } from "../context/ThemeContext";
import {
  Minus,
  Plus,
  Bold,
  Italic,
  Underline,
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Check,
  Printer,
  RotateCcw,
  Palette,
  PenTool,
  Move,
  Zap,
} from "lucide-react";

// ── Reusable Section Card ─────────────────────────────────────────────
const SectionCard = ({ title, icon, children, isDark }) => (
  <div
    style={{
      borderRadius: "1rem",
      padding: "1.25rem",
      transition: "all 0.3s ease",
      backgroundColor: isDark
        ? "rgba(255,255,255,0.03)"
        : "rgba(255,255,255,0.85)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      border: isDark
        ? "1px solid rgba(255,255,255,0.08)"
        : "1px solid rgba(229,231,235,0.8)",
      boxShadow: isDark
        ? "0 4px 20px rgba(0,0,0,0.2)"
        : "0 4px 20px rgba(59,130,246,0.05)",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = isDark
        ? "0 0 15px rgba(59,130,246,0.1), 0 4px 20px rgba(0,0,0,0.2)"
        : "0 0 15px rgba(59,130,246,0.08), 0 4px 20px rgba(59,130,246,0.05)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = isDark
        ? "0 4px 20px rgba(0,0,0,0.2)"
        : "0 4px 20px rgba(59,130,246,0.05)";
    }}
  >
    {/* Card Header */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        marginBottom: "1rem",
      }}
    >
      <span style={{ color: "#3b82f6", display: "flex", flexShrink: 0 }}>
        {icon}
      </span>
      <h3
        style={{
          fontSize: "0.7rem",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: isDark ? "#9ca3af" : "#6b7280",
          margin: 0,
        }}
      >
        {title}
      </h3>
    </div>
    {children}
  </div>
);

// ── Font Size Control ─────────────────────────────────────────────────
const FontSizeControl = () => {
  const { isDark } = useTheme();
  const { fontSize, increaseFontSize, decreaseFontSize } = useTShirt();

  return (
    <SectionCard
      title="Font Size"
      icon={<Type size={13} />}
      isDark={isDark}
    >
      {/* Buttons Row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
        }}
      >
        {/* Decrease */}
        <button
          onClick={decreaseFontSize}
          disabled={fontSize <= 10}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.375rem",
            padding: "0.75rem",
            borderRadius: "0.75rem",
            fontWeight: 700,
            fontSize: "0.8rem",
            cursor: fontSize <= 10 ? "not-allowed" : "pointer",
            opacity: fontSize <= 10 ? 0.4 : 1,
            background:
              "linear-gradient(135deg, rgba(37,99,235,0.15), rgba(37,99,235,0.08))",
            border: "1px solid rgba(59,130,246,0.3)",
            color: "#60a5fa",
            transition: "all 0.25s ease",
          }}
          onMouseEnter={(e) => {
            if (fontSize > 10) {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 0 20px rgba(59,130,246,0.4)";
              e.currentTarget.style.background =
                "linear-gradient(135deg, rgba(37,99,235,0.25), rgba(37,99,235,0.15))";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.background =
              "linear-gradient(135deg, rgba(37,99,235,0.15), rgba(37,99,235,0.08))";
          }}
        >
          <Minus size={15} />
          Decrease
        </button>

        {/* Size Display */}
        <div
          style={{
            padding: "0.75rem 1.25rem",
            borderRadius: "0.75rem",
            textAlign: "center",
            minWidth: "80px",
            backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "#f9fafb",
            border: isDark
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid #f3f4f6",
          }}
        >
          <span
            style={{
              fontSize: "1.75rem",
              fontWeight: 900,
              background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              display: "block",
              lineHeight: 1,
            }}
          >
            {fontSize}
          </span>
          <span
            style={{
              fontSize: "0.65rem",
              color: isDark ? "#6b7280" : "#9ca3af",
              display: "block",
              marginTop: "0.2rem",
            }}
          >
            px
          </span>
        </div>

        {/* Increase */}
        <button
          onClick={increaseFontSize}
          disabled={fontSize >= 60}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.375rem",
            padding: "0.75rem",
            borderRadius: "0.75rem",
            fontWeight: 700,
            fontSize: "0.8rem",
            cursor: fontSize >= 60 ? "not-allowed" : "pointer",
            opacity: fontSize >= 60 ? 0.4 : 1,
            background:
              "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(124,58,237,0.08))",
            border: "1px solid rgba(139,92,246,0.3)",
            color: "#a78bfa",
            transition: "all 0.25s ease",
          }}
          onMouseEnter={(e) => {
            if (fontSize < 60) {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 0 20px rgba(139,92,246,0.4)";
              e.currentTarget.style.background =
                "linear-gradient(135deg, rgba(124,58,237,0.25), rgba(124,58,237,0.15))";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.background =
              "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(124,58,237,0.08))";
          }}
        >
          <Plus size={15} />
          Increase
        </button>
      </div>

      {/* Progress Bar */}
      <div
        style={{
          marginTop: "0.75rem",
          height: "5px",
          borderRadius: "9999px",
          backgroundColor: isDark ? "rgba(255,255,255,0.08)" : "#f3f4f6",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            borderRadius: "9999px",
            background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
            width: `${((fontSize - 10) / 50) * 100}%`,
            transition: "width 0.3s ease",
          }}
        />
      </div>
    </SectionCard>
  );
};

// ── Font Style Control ────────────────────────────────────────────────
const FontStyleControl = () => {
  const { isDark } = useTheme();
  const {
    fontWeight,
    setFontWeight,
    fontStyle,
    setFontStyle,
    textDecoration,
    setTextDecoration,
  } = useTShirt();

  const styles = [
    {
      id: "bold",
      icon: <Bold size={16} />,
      label: "Bold",
      isActive: fontWeight === "bold",
      onClick: () =>
        setFontWeight(fontWeight === "bold" ? "normal" : "bold"),
    },
    {
      id: "italic",
      icon: <Italic size={16} />,
      label: "Italic",
      isActive: fontStyle === "italic",
      onClick: () =>
        setFontStyle(fontStyle === "italic" ? "normal" : "italic"),
    },
    {
      id: "underline",
      icon: <Underline size={16} />,
      label: "Underline",
      isActive: textDecoration === "underline",
      onClick: () =>
        setTextDecoration(
          textDecoration === "underline" ? "none" : "underline"
        ),
    },
    {
      id: "normal",
      icon: <Type size={16} />,
      label: "Normal",
      isActive:
        fontWeight === "normal" &&
        fontStyle === "normal" &&
        textDecoration === "none",
      onClick: () => {
        setFontWeight("normal");
        setFontStyle("normal");
        setTextDecoration("none");
      },
    },
  ];

  return (
    <SectionCard
      title="Font Style"
      icon={<PenTool size={13} />}
      isDark={isDark}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "0.5rem",
        }}
      >
        {styles.map((s) => (
          <button
            key={s.id}
            onClick={s.onClick}
            title={s.label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.375rem",
              padding: "0.75rem 0.5rem",
              borderRadius: "0.75rem",
              fontSize: "0.75rem",
              fontFamily: '"Times New Roman", Times, serif',
              cursor: "pointer",
              transition: "all 0.25s ease",
              background: s.isActive
                ? "linear-gradient(135deg, #2563eb, #7c3aed)"
                : isDark
                ? "rgba(255,255,255,0.04)"
                : "#f9fafb",
              border: s.isActive
                ? "1px solid rgba(59,130,246,0.5)"
                : isDark
                ? "1px solid rgba(255,255,255,0.08)"
                : "1px solid #f3f4f6",
              color: s.isActive
                ? "#ffffff"
                : isDark
                ? "#9ca3af"
                : "#4b5563",
              boxShadow: s.isActive
                ? "0 0 20px rgba(59,130,246,0.35)"
                : "none",
              transform: "translateY(0)",
            }}
            onMouseEnter={(e) => {
              if (!s.isActive) {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.borderColor = isDark
                  ? "rgba(59,130,246,0.3)"
                  : "#93c5fd";
                e.currentTarget.style.color = "#3b82f6";
              }
            }}
            onMouseLeave={(e) => {
              if (!s.isActive) {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = isDark
                  ? "rgba(255,255,255,0.08)"
                  : "#f3f4f6";
                e.currentTarget.style.color = isDark ? "#9ca3af" : "#4b5563";
              }
            }}
          >
            {s.icon}
            <span style={{ fontSize: "0.65rem", fontFamily: "sans-serif" }}>
              {s.label}
            </span>
          </button>
        ))}
      </div>
    </SectionCard>
  );
};

// ── Text Color Control ────────────────────────────────────────────────
const TextColorControl = () => {
  const { isDark } = useTheme();
  const { textColor, setTextColor } = useTShirt();

  const colors = [
    { hex: "#ffffff", label: "White" },
    { hex: "#f8bb00", label: "Gold" },
    { hex: "#028750", label: "Emerald" },
    { hex: "#242424", label: "Black" },
    { hex: "#714a83", label: "Purple" },
    { hex: "#a3b3a9", label: "Silver" },
    { hex: "#3b82f6", label: "Blue" },
    { hex: "#ef4444", label: "Red" },
    { hex: "#f97316", label: "Orange" },
    { hex: "#10b981", label: "Green" },
  ];

  return (
    <SectionCard
      title="Text Color"
      icon={<Palette size={13} />}
      isDark={isDark}
    >
      {/* Color Circles */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.625rem",
          justifyContent: "center",
        }}
      >
        {colors.map((color) => (
          <button
            key={color.hex}
            onClick={() => setTextColor(color.hex)}
            title={color.label}
            style={{
              position: "relative",
              width: "2.25rem",
              height: "2.25rem",
              borderRadius: "50%",
              backgroundColor: color.hex,
              border:
                textColor === color.hex
                  ? "2.5px solid #60a5fa"
                  : isDark
                  ? "2px solid rgba(255,255,255,0.15)"
                  : "2px solid #d1d5db",
              cursor: "pointer",
              transition: "all 0.25s ease",
              transform:
                textColor === color.hex ? "scale(1.2)" : "scale(1)",
              boxShadow:
                textColor === color.hex
                  ? "0 0 0 3px rgba(96,165,250,0.25), 0 0 15px rgba(59,130,246,0.4)"
                  : "0 2px 6px rgba(0,0,0,0.15)",
            }}
            onMouseEnter={(e) => {
              if (textColor !== color.hex) {
                e.currentTarget.style.transform =
                  "scale(1.15) translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 15px rgba(59,130,246,0.25)";
              }
            }}
            onMouseLeave={(e) => {
              if (textColor !== color.hex) {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 2px 6px rgba(0,0,0,0.15)";
              }
            }}
          >
            {textColor === color.hex && (
              <span
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color:
                    color.hex === "#ffffff" || color.hex === "#f8bb00"
                      ? "#000000"
                      : "#ffffff",
                }}
              >
                ✓
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Custom Color Picker */}
      <div
        style={{
          marginTop: "0.75rem",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          padding: "0.5rem 0.75rem",
          borderRadius: "0.75rem",
          backgroundColor: isDark ? "rgba(255,255,255,0.04)" : "#f9fafb",
          border: isDark
            ? "1px solid rgba(255,255,255,0.08)"
            : "1px solid #f3f4f6",
        }}
      >
        <span
          style={{
            fontSize: "0.75rem",
            color: isDark ? "#6b7280" : "#9ca3af",
            flexShrink: 0,
          }}
        >
          Custom:
        </span>
        <input
          type="color"
          value={textColor}
          onChange={(e) => setTextColor(e.target.value)}
          style={{
            width: "2rem",
            height: "1.75rem",
            borderRadius: "0.5rem",
            cursor: "pointer",
            border: "none",
            padding: 0,
            backgroundColor: "transparent",
          }}
        />
        {/* Color Dot Preview */}
        <div
          style={{
            width: "1rem",
            height: "1rem",
            borderRadius: "50%",
            backgroundColor: textColor,
            border: "1.5px solid rgba(255,255,255,0.3)",
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontSize: "0.7rem",
            fontFamily: "monospace",
            padding: "0.2rem 0.5rem",
            borderRadius: "0.4rem",
            backgroundColor: isDark
              ? "rgba(255,255,255,0.08)"
              : "#ffffff",
            color: isDark ? "#d1d5db" : "#374151",
            border: isDark
              ? "1px solid rgba(255,255,255,0.1)"
              : "1px solid #e5e7eb",
          }}
        >
          {textColor.toUpperCase()}
        </span>
      </div>
    </SectionCard>
  );
};

// ── Text Input Control ────────────────────────────────────────────────
const TextInputControl = () => {
  const { isDark } = useTheme();
  const { inputValue, setInputValue, applyText } = useTShirt();

  const handleKeyDown = (e) => {
    if (e.key === "Enter") applyText();
  };

  return (
    <SectionCard
      title="Custom Text"
      icon={<PenTool size={13} />}
      isDark={isDark}
    >
      <div style={{ display: "flex", gap: "0.5rem" }}>
        {/* Input Wrapper */}
        <div style={{ flex: 1, position: "relative" }}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your text here..."
            maxLength={30}
            style={{
              width: "100%",
              padding: "0.75rem 3rem 0.75rem 1rem",
              borderRadius: "0.75rem",
              fontSize: "0.875rem",
              border: isDark
                ? "1px solid rgba(255,255,255,0.15)"
                : "1px solid #e5e7eb",
              backgroundColor: isDark
                ? "rgba(255,255,255,0.05)"
                : "#ffffff",
              color: isDark ? "#ffffff" : "#111827",
              outline: "none",
              transition: "all 0.25s ease",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "rgba(59,130,246,0.5)";
              e.target.style.boxShadow =
                "0 0 0 3px rgba(59,130,246,0.1)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = isDark
                ? "rgba(255,255,255,0.15)"
                : "#e5e7eb";
              e.target.style.boxShadow = "none";
            }}
          />
          {/* Character Count */}
          <span
            style={{
              position: "absolute",
              right: "0.75rem",
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: "0.65rem",
              color: isDark ? "#4b5563" : "#9ca3af",
              pointerEvents: "none",
            }}
          >
            {inputValue.length}/30
          </span>
        </div>

        {/* Apply Button */}
        <button
          onClick={applyText}
          disabled={!inputValue.trim()}
          style={{
            padding: "0.75rem 1rem",
            borderRadius: "0.75rem",
            border: "none",
            cursor: inputValue.trim() ? "pointer" : "not-allowed",
            opacity: inputValue.trim() ? 1 : 0.4,
            background: inputValue.trim()
              ? "linear-gradient(135deg, #2563eb, #7c3aed)"
              : "#6b7280",
            color: "#ffffff",
            transition: "all 0.25s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: inputValue.trim()
              ? "0 0 20px rgba(59,130,246,0.3)"
              : "none",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            if (inputValue.trim()) {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 0 30px rgba(59,130,246,0.5), 0 0 60px rgba(139,92,246,0.2)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = inputValue.trim()
              ? "0 0 20px rgba(59,130,246,0.3)"
              : "none";
          }}
        >
          <Check size={18} />
        </button>
      </div>
    </SectionCard>
  );
};

// ── Text Alignment Control ────────────────────────────────────────────
const TextAlignControl = () => {
  const { isDark } = useTheme();
  const { textAlign, setTextAlign } = useTShirt();

  const aligns = [
    { value: "left", icon: <AlignLeft size={18} />, label: "Left" },
    { value: "center", icon: <AlignCenter size={18} />, label: "Center" },
    { value: "right", icon: <AlignRight size={18} />, label: "Right" },
  ];

  return (
    <SectionCard
      title="Text Alignment"
      icon={<Move size={13} />}
      isDark={isDark}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "0.5rem",
        }}
      >
        {aligns.map((align) => (
          <button
            key={align.value}
            onClick={() => setTextAlign(align.value)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.375rem",
              padding: "0.875rem 0.5rem",
              borderRadius: "0.75rem",
              cursor: "pointer",
              transition: "all 0.25s ease",
              background: textAlign === align.value
                ? "linear-gradient(135deg, #2563eb, #7c3aed)"
                : isDark
                ? "rgba(255,255,255,0.04)"
                : "#f9fafb",
              border: textAlign === align.value
                ? "1px solid rgba(59,130,246,0.5)"
                : isDark
                ? "1px solid rgba(255,255,255,0.08)"
                : "1px solid #f3f4f6",
              color: textAlign === align.value
                ? "#ffffff"
                : isDark
                ? "#9ca3af"
                : "#4b5563",
              boxShadow: textAlign === align.value
                ? "0 0 20px rgba(59,130,246,0.35)"
                : "none",
            }}
            onMouseEnter={(e) => {
              if (textAlign !== align.value) {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.borderColor = isDark
                  ? "rgba(59,130,246,0.3)"
                  : "#93c5fd";
                e.currentTarget.style.color = "#3b82f6";
              }
            }}
            onMouseLeave={(e) => {
              if (textAlign !== align.value) {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = isDark
                  ? "rgba(255,255,255,0.08)"
                  : "#f3f4f6";
                e.currentTarget.style.color = isDark ? "#9ca3af" : "#4b5563";
              }
            }}
          >
            {align.icon}
            <span style={{ fontSize: "0.7rem" }}>{align.label}</span>
          </button>
        ))}
      </div>
    </SectionCard>
  );
};

// ── Action Buttons ────────────────────────────────────────────────────
const ActionButtons = () => {
  const { isDark } = useTheme();
  const { resetAll } = useTShirt();

  return (
    <SectionCard
      title="Actions"
      icon={<Zap size={13} />}
      isDark={isDark}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {/* Print Button */}
        <button
          onClick={() => window.print()}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.625rem",
            padding: "1rem",
            borderRadius: "0.75rem",
            border: "none",
            cursor: "pointer",
            background: "linear-gradient(135deg, #2563eb, #7c3aed)",
            color: "#ffffff",
            fontWeight: 700,
            fontSize: "0.875rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            boxShadow:
              "0 0 30px rgba(59,130,246,0.3), 0 0 60px rgba(139,92,246,0.15)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 0 40px rgba(59,130,246,0.5), 0 0 80px rgba(139,92,246,0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 0 30px rgba(59,130,246,0.3), 0 0 60px rgba(139,92,246,0.15)";
          }}
        >
          <Printer size={18} />
          Print T-Shirt Design
        </button>

        {/* Reset Button */}
        <button
          onClick={resetAll}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.625rem",
            padding: "0.875rem",
            borderRadius: "0.75rem",
            border: isDark
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid #f3f4f6",
            cursor: "pointer",
            backgroundColor: isDark ? "rgba(255,255,255,0.04)" : "#f9fafb",
            color: isDark ? "#9ca3af" : "#6b7280",
            fontWeight: 600,
            fontSize: "0.8rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            transition: "all 0.25s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.backgroundColor = isDark
              ? "rgba(239,68,68,0.1)"
              : "#fef2f2";
            e.currentTarget.style.borderColor = "rgba(239,68,68,0.3)";
            e.currentTarget.style.color = "#f87171";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.backgroundColor = isDark
              ? "rgba(255,255,255,0.04)"
              : "#f9fafb";
            e.currentTarget.style.borderColor = isDark
              ? "rgba(255,255,255,0.08)"
              : "#f3f4f6";
            e.currentTarget.style.color = isDark ? "#9ca3af" : "#6b7280";
          }}
        >
          <RotateCcw size={15} />
          Reset All
        </button>
      </div>
    </SectionCard>
  );
};

// ── Main Control Panel ────────────────────────────────────────────────
const ControlPanel = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        width: "100%",
      }}
    >
      <TextInputControl />
      <FontSizeControl />
      <FontStyleControl />
      <TextColorControl />
      <TextAlignControl />
      <ActionButtons />
    </div>
  );
};

export default ControlPanel;