import React from "react";
import { useTheme } from "../context/ThemeContext";
import {
  FaInstagram,
  FaTwitter,
  FaFacebook,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";
import {
  Shirt,
  Heart,
  Mail,
  Phone,
  MapPin,
  ArrowRight,   // ✅ this must exist
  Zap,
} from "lucide-react";
const Footer = () => {
  const { isDark } = useTheme();

  const footerLinks = {
    Product: [
      { label: "T-Shirt Designer", href: "#" },
      { label: "Color Picker", href: "#" },
      { label: "Font Styles", href: "#" },
      { label: "Print Preview", href: "#" },
      { label: "Bulk Orders", href: "#" },
    ],
    Company: [
      { label: "About Us", href: "#" },
      { label: "Our Story", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press Kit", href: "#" },
      { label: "Blog", href: "#" },
    ],
    Support: [
      { label: "Help Center", href: "#" },
      { label: "Contact Us", href: "#" },
      { label: "Shipping Info", href: "#" },
      { label: "Returns", href: "#" },
      { label: "Track Order", href: "#" },
    ],
    Legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Refund Policy", href: "#" },
    ],
  };

  const socialLinks = [
  {
    icon: <FaInstagram size={18} />,
    label: "Instagram",
    href: "#",
    color: "hover:text-pink-400",
  },
  {
    icon: <FaTwitter size={18} />,
    label: "Twitter",
    href: "#",
    color: "hover:text-sky-400",
  },
  {
    icon: <FaFacebook size={18} />,
    label: "Facebook",
    href: "#",
    color: "hover:text-blue-500",
  },
  {
    icon: <FaYoutube size={18} />,
    label: "YouTube",
    href: "#",
    color: "hover:text-red-500",
  },
  {
    icon: <FaLinkedin size={18} />,
    label: "LinkedIn",
    href: "#",
    color: "hover:text-blue-400",
  },
];


  return (
    <footer
      className={`
        w-full mt-8 transition-all duration-300
        ${
          isDark
            ? "bg-[#0B1120] border-t border-blue-500/10"
            : "bg-gray-50 border-t border-gray-200"
        }
      `}
    >
     
      {/* ── Newsletter Bar ────────────────────── */}
      <div
        className={`
          w-full py-8 border-b
          ${
            isDark
              ? "border-blue-500/10 bg-[#0B1120]"
              : "border-gray-200 bg-white"
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Text */}
            <div className="text-center md:text-left">
              <h3
                className={`
                  text-lg font-bold
                  ${isDark ? "text-white" : "text-gray-900"}
                `}
              >
                 Get Design Inspiration Weekly
              </h3>
              <p
                className={`
                  text-sm mt-1
                  ${isDark ? "text-gray-400" : "text-gray-500"}
                `}
              >
                Join 50,000+ designers. No spam, unsubscribe anytime.
              </p>
            </div>

            {/* Input */}
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email..."
                className={`
                  flex-1 md:w-72 px-4 py-3 rounded-xl text-sm
                  border outline-none transition-all duration-300
                  focus:ring-2 focus:ring-blue-500/50
                  ${
                    isDark
                      ? `bg-white/5 border-white/20 text-white
                         placeholder-gray-500 focus:border-blue-500/50`
                      : `bg-white border-gray-200 text-gray-900
                         placeholder-gray-400 focus:border-blue-400`
                  }
                `}
              />
              <button
                className="
                  px-5 py-3 rounded-xl font-semibold text-sm
                  text-white whitespace-nowrap
                  btn-primary
                  flex items-center gap-2
                "
              >
                Subscribe
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Footer Content ───────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* ── Brand Column ── */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className="
                  p-2.5 rounded-xl
                  bg-gradient-to-r from-[#2563EB] to-[#7C3AED]
                  shadow-glow-premium
                "
              >
                <Shirt className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2
                  className="
                    text-xl font-black
                    bg-gradient-to-r from-blue-500 to-purple-500
                    bg-clip-text text-transparent
                    text-glow
                  "
                >
                  AquaFlow Tech
                </h2>
                <p
                  className={`text-xs ${
                    isDark ? "text-gray-500" : "text-gray-400"
                  }`}
                >
                  ♒ Premium Design Studio
                </p>
              </div>
            </div>

            {/* Description */}
            <p
              className={`
                text-sm leading-relaxed mb-6
                ${isDark ? "text-gray-400" : "text-gray-500"}
              `}
            >
              AquaFlow Tech is your premium destination for custom T-shirt
              design. We blend cutting-edge technology with creative freedom
              — just like water flows, your creativity flows here.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col gap-3">
              {[
                {
                  icon: <Mail size={14} />,
                  text: "mh410981@gmail.com",
                },
                {
                  icon: <Phone size={14} />,
                  text: "+92 3135633317",
                },
                {
                  icon: <MapPin size={14} />,
                  text: "Islamabad, Pakistan 🇵🇰",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`
                    flex items-center gap-3 text-sm
                    ${isDark ? "text-gray-400" : "text-gray-500"}
                  `}
                >
                  <span className="text-blue-400 flex-shrink-0">
                    {item.icon}
                  </span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  title={social.label}
                  className={`
                    p-2.5 rounded-xl transition-all duration-300
                    hover:-translate-y-1 hover:shadow-glow-blue
                    ${
                      isDark
                        ? `bg-white/5 border border-white/10
                           text-gray-400 ${social.color}
                           hover:bg-white/10 hover:border-blue-500/30`
                        : `bg-white border border-gray-200
                           text-gray-500 ${social.color}
                           hover:border-blue-300 shadow-sm`
                    }
                  `}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── Links Columns ── */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="lg:col-span-1">
              <h4
                className={`
                  text-xs font-bold uppercase tracking-widest mb-4
                  ${isDark ? "text-gray-300" : "text-gray-700"}
                `}
              >
                {category}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.href}
                      className={`
                        text-sm transition-all duration-200
                        flex items-center gap-1.5 group
                        ${
                          isDark
                            ? "text-gray-500 hover:text-blue-400"
                            : "text-gray-500 hover:text-blue-600"
                        }
                      `}
                    >
                      <ArrowRight
                        size={10}
                        className="
                          opacity-0 group-hover:opacity-100
                          -translate-x-2 group-hover:translate-x-0
                          transition-all duration-200
                          text-blue-400
                        "
                      />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Aquarius Brand Badge ──────────────── */}
      <div
        className={`
          mx-4 sm:mx-6 lg:mx-8 mb-6 rounded-2xl p-4
          ${isDark ? "glass-card" : "glass-card-light"}
        `}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row
          items-center justify-between gap-4">
         
        </div>
      </div>

      {/* ── Bottom Bar ───────────────────────── */}
      <div
        className={`
          border-t py-5
          ${isDark ? "border-blue-500/10" : "border-gray-200"}
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center
            justify-between gap-3 text-xs">

            {/* Copyright */}
            <p
              className={`
                flex items-center gap-1.5
                ${isDark ? "text-gray-600" : "text-gray-400"}
              `}
            >
              © {new Date().getFullYear()}
              <span
                className="
                  font-semibold
                  bg-gradient-to-r from-blue-500 to-purple-500
                  bg-clip-text text-transparent
                "
              >
                AquaFlow Tech
              </span>
              — All rights reserved. Made with
              <Heart
                size={10}
                className="text-red-400 fill-red-400 mx-0.5"
              />
              in Pakistan 🇵🇰
            </p>

            {/* Tech Stack */}
            <p
              className={`
                flex items-center gap-2
                ${isDark ? "text-gray-700" : "text-gray-300"}
              `}
            >
              
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;