import React from "react";
import PrimaryButton from "./PrimaryButton";

const Navbar = () => {
  // Smooth scroll to section
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="w-full flex flex-col md:flex-row justify-between items-center px-6 md:px-12 lg:px-20 py-4 bg-white/60 backdrop-blur-lg shadow-md sticky top-0 z-50 border-b border-pink-300">
      {/* Logo Section */}
      <div className="flex items-center space-x-2 mb-3 md:mb-0 cursor-pointer hover:scale-105 transition-transform duration-300">
        <div className="w-9 h-9 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-inner">
          <span className="text-white font-bold text-lg">M</span>
        </div>
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-pink-500 via-rose-400 to-fuchsia-500 bg-clip-text text-transparent drop-shadow-sm">
          McLaren
        </h1>
      </div>

      {/* Navigation Links (aligned to the right) */}
      <div className="flex space-x-10 text-gray-700 font-semibold text-base md:text-lg">
        <button
          onClick={() => scrollToSection("features")}
          className="hover:text-pink-500 hover:underline underline-offset-4 transition-all duration-200"
        >
          Features
        </button>
        <button
          onClick={() => scrollToSection("about")}
          className="hover:text-pink-500 hover:underline underline-offset-4 transition-all duration-200"
        >
          About
        </button>
        <button
          onClick={() => scrollToSection("contact")}
          className="hover:text-pink-500 hover:underline underline-offset-4 transition-all duration-200"
        >
          Contact
        </button>
      </div>
    </nav>
  );
};

export default Navbar;