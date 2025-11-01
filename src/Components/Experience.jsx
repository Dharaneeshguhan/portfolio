const Experience = () => {
  const experiences = [
    {
      company: "Intern PE",
      role: "Python Intern",
      period: "June 2023 - July 2023",
      description:
        "During my InternPe internship, I gained hands-on experience building interactive and dynamic web applications. Recognized as a top developer for outstanding project delivery.",
      logo: "https://th.bing.com/th/id/OIP.SimJV30sWilr9-dk35xQtQAAAA?w=151&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" // (your long base64 string here)
    },
  ];

  return (
    <section
      id="experience"
      className="w-full bg-white py-16 px-4 md:px-10 flex flex-col items-center"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-12">
        Professional Experience
      </h2>

      <div className="max-w-5xl w-full flex flex-col gap-10">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center md:items-start bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition-all duration-300"
          >
            <div className="w-24 h-24 mb-4 md:mb-0 md:mr-6 flex-shrink-0">
              <img
                src={exp.logo}
                alt={`${exp.company} Logo`}   // ✅ fixed alt syntax
                className="w-full h-full object-cover rounded-full border-2 border-orange-400"
              />
            </div>

            <div className="flex flex-col">
              <h3 className="text-2xl font-semibold text-orange-500">
                {exp.company}
              </h3>
              <p className="text-md text-gray-600 mb-2">
                <strong>{exp.role}</strong> | {exp.period}
              </p>
              <p className="text-gray-700">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
