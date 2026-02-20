import { motion } from "framer-motion";

const Skills = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { img: "https://upload.wikimedia.org/wikipedia/commons/1/19/C_Logo.png", name: "C" },
        { img: "https://upload.wikimedia.org/wikipedia/commons/1/18/ISO_C%2B%2B_Logo.svg", name: "C++" },
        { img: "https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg", name: "Java" },
      ],
    },
    {
      title: "Web Development",
      skills: [
        { img: "https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg", name: "HTML" },
        { img: "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg", name: "CSS" },
        { img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png", name: "JavaScript" },
        { img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg", name: "React" },
      ],
    },
    {
      title: "Tools & Frameworks",
      skills: [
        { img: "https://upload.wikimedia.org/wikipedia/commons/4/44/Spring_Framework_Logo_2018.svg", name: "Spring Boot" },
        { img: "https://webimages.mongodb.com/_com_assets/cms/mongodb_logo1-76twgcu2dm.png", name: "MongoDB" },
        { img: "https://git-scm.com/images/logos/downloads/Git-Icon-1788C.png", name: "Git" },
        { img: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg", name: "Node.js" },
        { img: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Docker_logo.svg", name: "Docker" },
      ],
    },
  ];

  return (
    <section id="skills" className="w-full bg-gradient-to-b from-[#0a0a0a] via-[#111827] to-[#0f172a] py-24 px-4 sm:px-6 lg:px-8 text-center relative">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 mb-4"
      >
        Skills
      </motion.h2>
      <motion.p
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.7, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-gray-400 mb-16 text-lg max-w-2xl mx-auto"
      >
        Technologies and tools I work with
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            transition={{ delay: index * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-slate-900/40 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-indigo-500/20 hover:border-indigo-400/50 hover:shadow-2xl hover:shadow-indigo-500/30 transition-all duration-500 bg-gradient-to-br from-indigo-950/30 via-slate-900/40 to-slate-950/50"
          >
            <h3 className="text-2xl font-bold text-white mb-8 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">{category.title}</h3>
            <div className="flex flex-wrap gap-4 justify-center">
              {category.skills.map((skill, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.1, y: -6 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="flex flex-col items-center gap-3 bg-gray-900/80 backdrop-blur-sm rounded-xl p-5 shadow-lg hover:shadow-xl hover:shadow-orange-500/40 border border-gray-800/50 hover:border-orange-500/60 transition-all duration-300 min-w-[120px] hover:bg-gray-800/90"
                >
                  <img src={skill.img} alt={skill.name} className="w-12 h-12 object-contain" />
                  <span className="text-base font-semibold text-gray-200">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
