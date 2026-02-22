import React from "react";
import {
  FaEnvelope,
  FaCode,
  FaGithub,
  FaLinkedin,
  FaFileDownload,
} from "react-icons/fa";
import { motion } from "framer-motion";
import profileImage from "../assets/Profile.jpg";
import Navbar from "./Navbar";
import Resume from "../assets/Resume.pdf";

const Hero = () => {
  return (
    <>
      <Navbar />
      <section
        id="home"
        className="w-full min-h-screen flex items-center justify-center pt-20 sm:pt-24 lg:pt-16 pb-10 md:pb-14 px-4 sm:px-6 lg:px-8 text-gray-100 overflow-hidden relative"
      >
        <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* ---- Left Text Section ---- */}
          <motion.div
            className="lg:w-1/2 w-full text-center lg:text-left"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.h1
              className="flex flex-col sm:flex-row items-center sm:items-baseline justify-center lg:justify-start gap-1 sm:gap-3 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight text-center sm:text-left"
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2 }}
            >
              <span className="text-gray-200 block sm:inline">Hi, I'm</span>{" "}
              <span
                className="inline-block text-center sm:text-left align-middle leading-tight text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 border-r-4 border-orange-400 whitespace-nowrap shadow-lg"
                style={{
                  width: "17ch",
                  maxWidth: "100%",
                  animation:
                    "typing 2.5s steps(17), blink 0.75s step-end infinite",
                }}
              >
                Dharaneesh Guhan T
              </span>
            </motion.h1>

            <motion.div
              className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto lg:mx-0 mb-6 shadow-lg shadow-orange-500/50"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1 }}
            ></motion.div>

            <motion.h2
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 mb-6 font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              Full Stack Developer{" "}
              <span className="text-orange-400 font-bold mx-2">|</span> ECE Student
            </motion.h2>

            <motion.p
              className="text-sm sm:text-base md:text-lg text-gray-400 mb-8 leading-relaxed max-w-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 1 }}
            >
              I design and build modern, scalable web applications using React,
              Spring Boot, and cloud-based architectures. I focus on performance,
              clean code, and impactful user experiences.
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 1 }}
            >
              {["React.js", "Spring Boot", "MongoDB", "AWS", "Docker"].map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="bg-gray-800/80 backdrop-blur-sm border border-gray-700/50 px-4 py-2 rounded-full text-sm font-medium shadow-lg hover:bg-gray-700/80 hover:border-orange-500/50 hover:shadow-orange-500/20 transition-all duration-300"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 1 }}
            >
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-5 py-3 rounded-xl text-sm sm:text-base font-semibold flex items-center gap-2 shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300"
              >
                <FaCode />
                View Projects
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="border-2 border-orange-500/80 text-orange-400 hover:bg-orange-500/10 hover:border-orange-400 px-5 py-3 rounded-xl text-sm sm:text-base font-semibold flex items-center gap-2 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20"
              >
                <FaEnvelope />
                Contact Me
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={Resume}
                download="DharaneeshGuhan_Resume.pdf"
                className="bg-gray-800/80 backdrop-blur-sm hover:bg-gray-700/80 text-white px-5 py-3 rounded-xl text-sm sm:text-base font-semibold flex items-center gap-2 border border-gray-700/50 hover:border-gray-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <FaFileDownload />
                Resume
              </motion.a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              className="flex justify-center lg:justify-start gap-4 mt-6 text-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 1 }}
            >
              <motion.a
                whileHover={{ scale: 1.2, y: -3 }}
                href="https://github.com"
                className="p-3 rounded-xl bg-gray-800/50 backdrop-blur-sm text-gray-400 hover:text-white hover:bg-gray-700/50 border border-gray-700/50 hover:border-gray-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <FaGithub />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, y: -3 }}
                href="https://linkedin.com"
                className="p-3 rounded-xl bg-gray-800/50 backdrop-blur-sm text-gray-400 hover:text-blue-400 hover:bg-gray-700/50 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <FaLinkedin />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* ---- Right Profile Section ---- */}
          <motion.div
            className="lg:w-1/2 flex justify-center relative"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className="relative w-[300px] max-w-[90%]"
              whileHover={{ scale: 1.05, rotate: 1 }}
              transition={{ type: "spring", stiffness: 150 }}
            >
              <motion.div
                className="bg-orange-500/20 rounded-3xl rotate-3 w-full h-full absolute top-4 left-4 -z-10 blur-sm"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              ></motion.div>

              <img
                src={profileImage}
                alt="Profile of Dharaneesh Guhan"
                className="rounded-2xl border-4 border-gray-800/80 shadow-2xl shadow-black/50 w-full object-cover"
              />

              <motion.div
                className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 bg-gray-900/95 backdrop-blur-md border border-orange-500/30 rounded-xl p-4 shadow-xl shadow-orange-500/20 text-center"
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              >
                <p className="text-orange-400 font-bold text-xl">5+</p>
                <p className="text-xs sm:text-sm text-gray-400">Projects Completed</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Premium transition divider */}
        <div className="h-20 bg-gradient-to-b from-transparent to-[#0b1220]"></div>

        {/* ---- Typing Animation ---- */}
        <style>{`
          @keyframes typing {
            from { width: 0 }
            to { width: 17ch }
          }
          @keyframes blink {
            from, to { border-color: transparent }
            50% { border-color: orange }
          }
        `}</style>
      </section>
    </>
  );
};

export default Hero;
