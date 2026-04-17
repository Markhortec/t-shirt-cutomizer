import React, { createContext, useContext, useState, useCallback } from "react";

const TShirtContext = createContext();

const TSHIRT_COLORS = {
  black: { label: "Midnight Black", value: "black", hex: "#1a1a1a" },
  white: { label: "Pure White", value: "white", hex: "#f8f8f8" },
  navy: { label: "Deep Navy", value: "navy", hex: "#1e3a8a" },
  purple: { label: "Royal Purple", value: "purple", hex: "#7c3aed" },
  blue: { label: "Ocean Blue", value: "blue", hex: "#2563eb" },
  gray: { label: "Storm Gray", value: "gray", hex: "#6b7280" },
};

const TEXT_COLORS = {
  white: { label: "White", hex: "#ffffff" },
  yellow: { label: "Gold", hex: "#f8bb00" },
  green: { label: "Emerald", hex: "#02875" },
  black: { label: "Black", hex: "#242424" },
  purple: { label: "Purple", hex: "#714a83" },
  lightgray: { label: "Silver", hex: "#a3b3a9" },
  blue: { label: "Blue", hex: "#3b82f6" },
  red: { label: "Red", hex: "#ef4444" },
};

export const TShirtProvider = ({ children }) => {
  const [customText, setCustomText] = useState("YOUR TEXT");
  const [inputValue, setInputValue] = useState("");
  const [fontSize, setFontSize] = useState(24);
  const [fontStyle, setFontStyle] = useState("normal");
  const [textDecoration, setTextDecoration] = useState("none");
  const [fontWeight, setFontWeight] = useState("normal");
  const [textAlign, setTextAlign] = useState("center");
  const [textColor, setTextColor] = useState("#ffffff");
  const [tshirtColor, setTshirtColor] = useState("black");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const saveToHistory = useCallback(
    (state) => {
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(state);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    },
    [history, historyIndex]
  );

  const increaseFontSize = () => {
    if (fontSize < 60) {
      setFontSize((prev) => prev + 2);
    }
  };

  const decreaseFontSize = () => {
    if (fontSize > 10) {
      setFontSize((prev) => prev - 2);
    }
  };

  const applyText = () => {
    if (inputValue.trim()) {
      saveToHistory({
        customText,
        fontSize,
        fontStyle,
        textDecoration,
        fontWeight,
        textAlign,
        textColor,
        tshirtColor,
      });
      setCustomText(inputValue.trim());
      setInputValue("");
    }
  };

  const resetAll = () => {
    setCustomText("YOUR TEXT");
    setFontSize(24);
    setFontStyle("normal");
    setTextDecoration("none");
    setFontWeight("normal");
    setTextAlign("center");
    setTextColor("#ffffff");
    setTshirtColor("black");
    setInputValue("");
  };

  return (
    <TShirtContext.Provider
      value={{
        customText,
        setCustomText,
        inputValue,
        setInputValue,
        fontSize,
        increaseFontSize,
        decreaseFontSize,
        fontStyle,
        setFontStyle,
        textDecoration,
        setTextDecoration,
        fontWeight,
        setFontWeight,
        textAlign,
        setTextAlign,
        textColor,
        setTextColor,
        tshirtColor,
        setTshirtColor,
        applyText,
        resetAll,
        TSHIRT_COLORS,
        TEXT_COLORS,
      }}
    >
      {children}
    </TShirtContext.Provider>
  );
};

export const useTShirt = () => useContext(TShirtContext);