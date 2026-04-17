import React from "react";
import { useTheme } from "../context/ThemeContext";
import { useTShirt } from "../context/TShirtContext";
import { Sun, Moon, Shirt, RotateCcw, Printer } from "lucide-react";

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const { resetAll } = useTShirt();

  return (
    <nav
      className={`
        sticky top-0 z-50 w-full
        ${
          isDark
            ? "bg-[#0B1120]/80 border-b border-blue-500/20"
            : "bg-white/80 border-b border-gray-200"
        }
        backdrop-blur-xl
        transition-all duration-300
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-ocean-breeze shadow-glow-premium">
              <Shirt className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1
                className={`
                  text-xl font-bold font-serif
                  bg-gradient-to-r from-blue-500 to-purple-500
                  bg-clip-text text-transparent
                  text-glow
                `}
              >
                DesignStudio
              </h1>
              <p
                className={`text-xs ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}
              >
                T-Shirt Customizer
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Reset Button */}
            <button
              onClick={resetAll}
              className={`
                p-2 rounded-xl transition-all duration-300
                ${
                  isDark
                    ? "hover:bg-white/10 text-gray-400 hover:text-white"
                    : "hover:bg-gray-100 text-gray-500 hover:text-gray-900"
                }
                group
              `}
              title="Reset All"
            >
              <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
            </button>

            {/* Print Button */}
            <button
              onClick={() => window.print()}
              className={`
                p-2 rounded-xl transition-all duration-300
                ${
                  isDark
                    ? "hover:bg-white/10 text-gray-400 hover:text-white"
                    : "hover:bg-gray-100 text-gray-500 hover:text-gray-900"
                }
              `}
              title="Print"
            >
              <Printer className="w-5 h-5" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="
                relative p-2 rounded-xl
                bg-gradient-to-r from-blue-600 to-purple-600
                shadow-glow-blue
                hover:shadow-glow-premium
                transition-all duration-300
                hover:-translate-y-0.5
              "
              title="Toggle Theme"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-white" />
              ) : (
                <Moon className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;