import React from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { TShirtProvider } from "./context/TShirtContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TShirtCanvas from "./components/TShirtCanvas";
import ControlPanel from "./components/ControlPanel";
import Footer from "./components/Footer";

const AppContent = () => {
  const { isDark } = useTheme();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: isDark ? "#0B1120" : "#ffffff",
        color: isDark ? "#ffffff" : "#0F172A",
        transition: "all 0.3s ease",
      }}
    >
      <Navbar />
      <Hero />

      <main
        style={{
          flex: 1,
          maxWidth: "1280px",
          margin: "0 auto",
          width: "100%",
          padding: "2rem 1rem",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              window.innerWidth >= 1024 ? "1fr 1fr" : "1fr",
            gap: "2rem",
            alignItems: "start",
          }}
        >
          <TShirtCanvas />
          <ControlPanel />
        </div>
      </main>

      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <TShirtProvider>
        <AppContent />
      </TShirtProvider>
    </ThemeProvider>
  );
};

export default App;