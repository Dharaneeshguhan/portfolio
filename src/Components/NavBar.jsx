import React, { useState } from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900/95 backdrop-blur-md text-white py-4 fixed w-full top-0 z-50 shadow-xl shadow-black/30 border-b border-gray-800/60">
      <div className="container mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <div className="flex items-center space-x-3 cursor-pointer group">
          <img
            src="/logo.png"
            className="w-10 h-10 rounded-full ring-2 ring-orange-500/30 group-hover:ring-orange-500/60 transition-all duration-300 shadow-lg"
            alt="Logo"
          />
          <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-orange-400 group-hover:to-orange-600 transition-all duration-300">Dharaneesh Guhan</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex space-x-1 text-sm">
          <a href="#hero" className="px-4 py-2 rounded-lg hover:text-orange-400 hover:bg-gray-800/50 transition-all duration-300 font-medium relative group">
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#skills" className="px-4 py-2 rounded-lg hover:text-orange-400 hover:bg-gray-800/50 transition-all duration-300 font-medium relative group">
            Skills
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#projects" className="px-4 py-2 rounded-lg hover:text-orange-400 hover:bg-gray-800/50 transition-all duration-300 font-medium relative group">
            Projects
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#experience" className="px-4 py-2 rounded-lg hover:text-orange-400 hover:bg-gray-800/50 transition-all duration-300 font-medium relative group">
            Experience
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#education" className="px-4 py-2 rounded-lg hover:text-orange-400 hover:bg-gray-800/50 transition-all duration-300 font-medium relative group">
            Education
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#certifications" className="px-4 py-2 rounded-lg hover:text-orange-400 hover:bg-gray-800/50 transition-all duration-300 font-medium relative group">
            Certifications
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#contact" className="px-4 py-2 rounded-lg hover:text-orange-400 hover:bg-gray-800/50 transition-all duration-300 font-medium relative group">
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
          </a>
        </div>

        {/* Social Icons (Desktop) */}
        <div className="hidden lg:flex space-x-3 text-2xl">
          <a
            href="https://github.com/Dharaneeshguhan"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:text-orange-400 hover:bg-gray-800/50 transition-all duration-300 hover:scale-110"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/dharaneeshguhan-t-a36140284"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:text-orange-400 hover:bg-gray-800/50 transition-all duration-300 hover:scale-110"
          >
            <FaLinkedin />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2 rounded-lg hover:bg-gray-800/50 transition-all duration-300" onClick={() => setIsOpen(!isOpen)}>
          <svg
            className="w-6 h-6 transition-transform duration-300"
            stroke="currentColor"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                isOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="bg-gray-800/95 backdrop-blur-md lg:hidden flex flex-col px-6 py-6 space-y-3 text-sm border-t border-gray-700/50 shadow-xl">
          <a href="#hero" onClick={() => setIsOpen(false)} className="px-4 py-3 rounded-lg hover:text-orange-400 hover:bg-gray-700/50 transition-all duration-300 font-medium">Home</a>
          <a href="#skills" onClick={() => setIsOpen(false)} className="px-4 py-3 rounded-lg hover:text-orange-400 hover:bg-gray-700/50 transition-all duration-300 font-medium">Skills</a>
          <a href="#projects" onClick={() => setIsOpen(false)} className="px-4 py-3 rounded-lg hover:text-orange-400 hover:bg-gray-700/50 transition-all duration-300 font-medium">Projects</a>
          <a href="#experience" onClick={() => setIsOpen(false)} className="px-4 py-3 rounded-lg hover:text-orange-400 hover:bg-gray-700/50 transition-all duration-300 font-medium">Experience</a>
          <a href="#education" onClick={() => setIsOpen(false)} className="px-4 py-3 rounded-lg hover:text-orange-400 hover:bg-gray-700/50 transition-all duration-300 font-medium">Education</a>
          <a href="#certifications" onClick={() => setIsOpen(false)} className="px-4 py-3 rounded-lg hover:text-orange-400 hover:bg-gray-700/50 transition-all duration-300 font-medium">Certifications</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="px-4 py-3 rounded-lg hover:text-orange-400 hover:bg-gray-700/50 transition-all duration-300 font-medium">Contact</a>

          {/* Social Icons (Mobile) */}
          <div className="flex space-x-4 text-2xl pt-4 border-t border-gray-700/50">
            <a
              href="https://github.com/Dharaneeshguhan"
              target="_blank"
              className="p-2 rounded-lg hover:text-orange-400 hover:bg-gray-700/50 transition-all duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/dharaneeshguhan-t-a36140284"
              target="_blank"
              className="p-2 rounded-lg hover:text-orange-400 hover:bg-gray-700/50 transition-all duration-300"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
