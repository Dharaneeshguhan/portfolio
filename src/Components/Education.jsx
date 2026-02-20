import { motion } from "framer-motion";

const Education = () => {
  const educationDetails = [
    {
      institution: "Sri Eshwar College of Engineering",
      period: "2023 - 2027",
      score: "CGPA: 7.82",
      degree: "Bachelors in Electronics and Communication Engineering",
      icon: "🎓",
    },
    {
      institution: "Adharsh Vidhalaya Metric Higher Secondary School",
      period: "2021 - 2023",
      score: "Percentage: 78%",
      degree: "Standard - 12th (HSC)",
      icon: "🎓",
    },
    {
      institution: "Adharsh Vidhalaya Metric Higher Secondary School",
      period: "2019 - 2021",
      score: "Percentage: 82%",
      degree: "Standard - 10th (SSLC)",
      icon: "🎓",
    },
  ];

  return (
    <section
      id="education"
      className="w-full bg-gradient-to-b from-[#0a0a0a] via-[#111827] to-[#0f172a]
                 py-24 px-4 sm:px-6 md:px-10 lg:px-12 flex flex-col items-center text-gray-200 relative"
    >
      {/* 🔥 Animated Heading */}
      <motion.h2
        className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text 
                   bg-gradient-to-r from-orange-400 via-orange-500 to-purple-500 mb-6 text-center"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Education
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        viewport={{ once: true }}
        className="text-gray-400 mb-16 text-center max-w-2xl text-lg"
      >
        My academic journey and achievements
      </motion.p>

      <div className="max-w-6xl w-full flex flex-col gap-8">
        {educationDetails.map((edu, index) => (
          <motion.div
            key={index}
            className="flex flex-col md:flex-row items-start 
                       bg-gradient-to-br from-slate-900/60 via-indigo-950/30 to-slate-950/50 backdrop-blur-md border border-slate-700/50 
                       p-8 rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-indigo-500/30 
                       transition-all duration-500 hover:border-indigo-400/60"
            whileHover={{
              scale: 1.02,
              y: -5,
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            {/* 🎓 Icon */}
            <motion.div
              className="text-6xl mr-6 mb-6 md:mb-0 flex-shrink-0"
              whileHover={{ rotate: 10, scale: 1.15 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              {edu.icon}
            </motion.div>

            {/* 📚 Education Details */}
            <div className="flex flex-col flex-grow">
              <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 mb-2">
                {edu.institution}
              </h3>
              <p className="text-base md:text-lg text-gray-400 mb-3">
                <span className="font-medium text-gray-300">{edu.period}</span> <span className="text-gray-600">|</span> <span className="text-orange-400 font-semibold">{edu.score}</span>
              </p>
              <p className="text-gray-300 mt-2 leading-relaxed text-base md:text-lg">
                {edu.degree}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
