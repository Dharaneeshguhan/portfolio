import { motion } from "framer-motion";

const Projects = () => {
  const projects = [
    {
      title: "Learn with Joy",
      description:
        "Learn with Joy is a modern, full-stack e-learning platform designed to provide an engaging and personalized learning experience.",
      domain: "Website Development using React",
      techStack: "React.js, MongoDB, Node.js, Tailwind CSS",
      link: "https://github.com/Dharaneeshguhan/E-Learning-platform",
    },
    {
      title: "Smart Step",
      description:
        "Developed an IoT-based animal rest monitoring system using NodeMCU (ESP8266) and MPU6050 accelerometer.",
      domain: "IoT & Web Development",
      techStack: "Java, Spring Boot, React.js, SQL, ESP8266",
      link: "https://github.com/Dharaneeshguhan/Cattle_Monitoring",
    },
    {
      title: "Music-Healer",
      description:
        "Full-stack music streaming web app using React.js, Spring Boot, JWT authentication.",
      domain: "Website Development",
      techStack: "React.js, Spring Boot, PostgreSQL, Docker",
      link: "https://github.com/Dharaneeshguhan/Music-Healer",
    },
    {
      title: "Steel Sense",
      description:
        "IoT-based furnace moisture monitoring system using ESP32 with real-time alerts.",
      domain: "IoT + Web Development",
      techStack: "ESP32, React.js, Spring Boot, SQL",
      link: "https://github.com/Dharaneeshguhan/SteelSense",
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.5 },
    }),
  };

  return (
    <section
      id="projects"
      className="w-full py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center"
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 mb-4 text-center"
      >
        Projects
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-gray-400 mb-10 text-center max-w-2xl"
      >
        Innovations in Technology and Leadership
      </motion.p>

      {/* SCROLL AREA */}
      <div className="w-full max-w-[1600px] overflow-visible">
        <div
          className="
            flex gap-6
            overflow-x-auto
            snap-x snap-mandatory
            scrollbar-hide
            px-4 lg:px-8
            py-4   /* IMPORTANT → gives top space for hover */
          "
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              whileHover={{ scale: 1.03, y: -8 }}
              transition={{ type: "spring", stiffness: 180 }}
              className="
                flex-shrink-0 snap-start
                w-[92%] sm:w-[80%] md:w-[65%]
                lg:w-[360px] xl:w-[380px]
                bg-white/5 backdrop-blur-md
                rounded-2xl p-6
                border border-cyan-500/20
                shadow-xl
                hover:border-cyan-400/50
                hover:shadow-2xl
                transition-all duration-300
                bg-gradient-to-br from-cyan-950/20 via-blue-950/20 to-slate-900/30
                flex flex-col
              "
            >
              <h3 className="text-xl font-bold text-orange-400 mb-3">
                {project.title}
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed mb-4 flex-grow">
                {project.description}
              </p>

              <div className="mb-3 p-3 bg-gray-900/60 rounded-xl border border-gray-800/60">
                <h4 className="text-orange-400 text-sm font-semibold mb-1">
                  Domain
                </h4>
                <p className="text-gray-300 text-sm">{project.domain}</p>
              </div>

              <div className="mb-4 p-3 bg-gray-900/60 rounded-xl border border-gray-800/60">
                <h4 className="text-orange-400 text-sm font-semibold mb-1">
                  Tech Stack
                </h4>
                <p className="text-gray-300 text-sm">{project.techStack}</p>
              </div>

              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="mt-auto text-center bg-gradient-to-r from-orange-500 to-orange-600 text-white py-2.5 rounded-xl font-semibold shadow-lg hover:shadow-orange-500/40"
              >
                View Project
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Hide scrollbar */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default Projects;