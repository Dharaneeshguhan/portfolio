import React from "react";
import {
  FaEnvelope,
  FaCode,
  FaGithub,
  FaLinkedin,
  FaFileDownload,
} from "react-icons/fa";
import profileImage from "../assets/Profile.jpg";
import Navbar from "./Navbar";
import Resume from "../assets/Resume.pdf";

const Hero = () => {
  return (
    <>
      <Navbar />
      <section
        id="home"
        className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-white px-4 sm:px-6 pt-32 pb-16"
      >
        <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">
              Hi, I'm{" "}
              <span
                className="text-orange-500 border-r-4 border-orange-500 whitespace-nowrap overflow-hidden inline-block"
                style={{
                  width: "17ch",
                  animation:
                    "typing 2.5s steps(17), blink 0.75s step-end infinite",
                }}
              >
                Dharaneesh Guhan T
              </span>
            </h1>

            <div className="w-20 h-1 bg-orange-500 rounded-full mx-auto lg:mx-0 mb-4"></div>

            <h2 className="text-2xl sm:text-3xl text-gray-600 mb-4">
              Full Stack Developer{" "}
              <span className="text-orange-500">|</span> ECE Student
            </h2>

            <p className="text-lg text-gray-600 mb-6">
              I architect and build full-stack web applications with modern
              technologies. Specializing in React, Spring Boot, and cloud
              solutions that deliver exceptional user experiences and business
              value.
            </p>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6">
              {["React.js", "Spring Boot", "MongoDB", "AWS"].map((tech) => (
                <span
                  key={tech}
                  className="bg-white border border-gray-300 px-3 py-1 rounded-full text-sm font-medium shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6">
              <a
                href="#projects"
                className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg text-lg font-semibold flex items-center gap-2 transition-transform hover:scale-105 shadow-md"
              >
                <FaCode />
                View Projects
              </a>

              <a
                href="#contact"
                className="border-2 border-orange-500 text-orange-500 hover:bg-orange-100 px-5 py-3 rounded-lg text-lg font-semibold flex items-center gap-2 transition-transform hover:scale-105"
              >
                <FaEnvelope />
                Contact Me
              </a>

              <a
                href={Resume}
                download="DharaneeshGuhan_Resume.pdf"
                className="bg-gray-800 hover:bg-gray-900 text-white px-5 py-3 rounded-lg text-lg font-semibold flex items-center gap-2 transition-transform hover:scale-105"
              >
                <FaFileDownload />
                Resume
              </a>
            </div>
          </div>

          {/* Right Content (Profile Image) */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative w-[300px] max-w-[90%]">
              <div className="bg-orange-100 rounded-3xl rotate-3 w-full h-full absolute top-4 left-4 -z-10"></div>
              <img
                src={profileImage}
                alt="Profile of Dharaneesh Guhan"
                className="rounded-2xl border-4 border-white shadow-xl w-full object-cover"
              />
              <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 bg-white border rounded-xl p-3 shadow-md text-center">
                <p className="text-orange-500 font-bold text-lg">5+</p>
                <p className="text-sm text-gray-600">Projects Completed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Typing Animation */}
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
