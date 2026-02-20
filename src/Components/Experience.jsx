import { motion } from "framer-motion";

const Experience = () => {
  const experiences = [
    {
      company: "Intern PE",
      role: "Python Intern",
      period: "June 2023 - July 2023",
      description:
        "During my InternPe internship, I gained hands-on experience building interactive and dynamic web applications. Recognized as a top developer for outstanding project delivery.",
      logo: "https://th.bing.com/th/id/OIP.SimJV30sWilr9-dk35xQtQAAAA?w=151&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    },
    {
      company: "Rampex",
      role: "Java FullStack Developer Intern",
      period: "June 2025 - July 2025",
      description:
        "Developed full-stack web applications using Java Spring Boot and React.js. Worked on API integrations, authentication, and responsive UI using Tailwind CSS.",
      logo: "https://th.bing.com/th/id/OIP.SimJV30sWilr9-dk35xQtQAAAA?w=151&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    },
  ];

  return (
    <section
      id="experience"
      className="w-full bg-gradient-to-b from-[#0a0a0a] via-[#111827] to-[#0f172a]
                 py-24 px-4 sm:px-6 md:px-10 lg:px-12 flex flex-col items-center text-white relative"
    >
      {/* ✨ Animated Heading */}
      <motion.h2
        className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text 
                   bg-gradient-to-r from-orange-400 via-orange-500 to-purple-500 drop-shadow-[0_0_15px_rgba(255,165,0,0.6)]
                   mb-6 text-center"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Professional Experience
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        viewport={{ once: true }}
        className="text-gray-400 mb-16 text-center max-w-2xl text-lg"
      >
        My journey in software development
      </motion.p>

      {/* 🔥 Experience Cards */}
      <div className="max-w-6xl w-full flex flex-col gap-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="flex flex-col md:flex-row items-center md:items-start 
                       bg-gradient-to-br from-purple-950/30 via-indigo-950/20 to-slate-900/40 backdrop-blur-md border border-purple-500/30 
                       p-8 rounded-2xl shadow-xl transition-all duration-500 
                       hover:border-purple-400/60 hover:shadow-2xl hover:shadow-purple-500/30"
            whileHover={{
              scale: 1.02,
              y: -5,
            }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            {/* 🧠 Logo Animation */}
            <motion.div
              className="w-28 h-28 mb-6 md:mb-0 md:mr-8 flex-shrink-0"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <img
                src={exp.logo}
                alt={`${exp.company} Logo`}
                className="w-full h-full object-cover rounded-full border-3 border-orange-500/60 shadow-lg shadow-orange-500/20"
              />
            </motion.div>

            {/* ✨ Experience Details */}
            <div className="flex flex-col flex-grow">
              <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 mb-2 tracking-wide">
                {exp.company}
              </h3>
              <p className="text-base md:text-lg text-gray-300 mb-3">
                <strong className="text-purple-300 font-semibold">{exp.role}</strong> <span className="text-gray-500">|</span>{" "}
                <span className="text-gray-400">{exp.period}</span>
              </p>
              <p className="text-gray-400 leading-relaxed text-base md:text-lg">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
