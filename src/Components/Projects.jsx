import { motion } from "framer-motion";

const Projects = () => {
  const projects = [
    {
      title: "Learn with Joy",
      description:
        "Learn with Joy is a modern, full-stack e-learning platform designed to provide an engaging and personalized learning experience. It features secure authentication, course previews, note-taking, progress tracking, and AI-driven recommendations. Built using React, Tailwind CSS, and Node.js.",
      domain: "Website Development using React",
      techStack: "React.js, MongoDB, Node.js, Tailwind CSS",
      link: "https://github.com/Dharaneeshguhan/E-Learning-platform",
    },
    {
      title: "Smart Step",
      description:
        "Developed an IoT-based animal rest monitoring system using NodeMCU (ESP8266) and an MPU6050 accelerometer. It detects rest and activity cycles, stores data locally, and sends it to a Spring Boot + MySQL backend for analysis — ensuring reliable farm monitoring.",
      domain: "IoT & Web Development",
      techStack: "Java, Spring Boot, React.js, SQL, ESP8266 ,Tailwind CSS",
      link: "https://github.com/Dharaneeshguhan/Cattle_Monitoring",
    },{
      title: "Music-Healer",
      description:
        "Developed a full-stack music streaming web app using React.js, Tailwind CSS, and Spring Boot with JWT authentication and MySQL. Implemented seamless playback (play, pause, shuffle, repeat, next, previous), real-time tracking, and user-specific favorites and playlists. Built a responsive, interactive UI with smooth navigation and persistent sessions for a personalized listening experience",
      domain: "Website Development using React",
      techStack: "React.js, Spring Boot, PostgreSQL, JWT, Docker, Tailwind CSS",
      link: "https://github.com/Dharaneeshguhan/Music-Healer",
    },{
      title: "Steel Sense",
      description:
        "Built an Developed an IoT-based furnace moisture monitoring system using ESP32 integrated with DHT11 and soil moisture sensors. The system measures real-time temperature, humidity, and moisture levels, sending data to ThingSpeak cloud and Telegram for alerts. It enhances furnace safety, enables predictive maintenance, and supports sustainable industrial operations.",
      domain: "Website Development using React",
      techStack: "ESP32, React.js, Spring Boot, SQL, Tailwind CSS",
      link: "https://github.com/Dharaneeshguhan/SteelSense",
    }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.3, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <section
      id="projects"
      className="w-full bg-gradient-to-b from-[#0a0a0a] via-[#111827] to-[#0f172a] py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center relative"
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 mb-4 text-center"
      >
        Projects
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        viewport={{ once: true }}
        className="text-gray-400 mb-16 text-center max-w-2xl text-lg"
      >
        Innovations in Technology and Leadership
      </motion.p>

      {/* Project Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl w-full">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            custom={index}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, y: -8 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white/5 backdrop-blur-md rounded-2xl p-8 lg:p-10 border border-cyan-500/20 shadow-xl hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-500 bg-gradient-to-br from-cyan-950/20 via-blue-950/20 to-slate-900/30 flex flex-col"
          >
            <h3 className="text-2xl lg:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 mb-5">
              {project.title}
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed text-base lg:text-lg flex-grow">
              {project.description}
            </p>

            <div className="mb-5 p-4 bg-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-800/60 hover:border-cyan-500/30 transition-all duration-300">
              <h4 className="text-base font-semibold text-orange-400 mb-2">Domain</h4>
              <p className="text-gray-300 text-sm lg:text-base">{project.domain}</p>
            </div>

            <div className="mb-6 p-4 bg-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-800/60 hover:border-cyan-500/30 transition-all duration-300">
              <h4 className="text-base font-semibold text-orange-400 mb-2">Tech Stack</h4>
              <p className="text-gray-300 text-sm lg:text-base">{project.techStack}</p>
            </div>

            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block mt-auto bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-3 px-8 rounded-xl transition-all shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/50 text-center"
            >
              View Project
            </motion.a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
