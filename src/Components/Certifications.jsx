const Certificates = () => {
  const certificates = [
    {
      name: "Mastering Data Structure and Algorithms Using C and C++",
      institution: "Udemy",
      date: "Nov 2023",
      link: "https://www.udemy.com/certificate/UC-4446ed7b-5d5a-4a1e-97f6-13720a6baf0b/",
    },
    {
      name: "Learn JAVA Programming – Beginner to Master ",
      institution: "Udemy",
      date: "Aug 2024",
      link: "https://www.udemy.com/certificate/UC-84dbe4b7-5c73-4777-8652-c5da7603f99c/",
    },
    {
      name: "Red Hat Application Development I: Programming in Java EE (AD183)",
      institution: "Red Hat",
      date: "Nov 2024",
      link: "https://drive.google.com/drive/folders/1S3g47moI9uygQ86mJM0JLRiLNCO6qjF7",
    },
    {
      name: "SQL Basic",
      institution: "HackerRank",
      date: "Nov 2024",
      link: "https://www.hackerrank.com/certificates/6e345a10c395",
    },
    {
      name: "Fundamental Algorithms: Design and Analysis",
      institution: "NPTEL",
      date: "Mar 2025",
      link: "https://drive.google.com/drive/folders/1IdsShvTDi_dLekO-4pk1L8kJ0SHVvk3b?usp=drive_link",
    },
    {
      name: "Paper Presentation",
      institution : "ICEAMST 2025 (Conference)",
      date : "Nov 2025",
      link : "https://drive.google.com/drive/folders/1IdsShvTDi_dLekO-4pk1L8kJ0SHVvk3b",
    }
  ];

  return (
    <section
      id="certificates"
      className="w-full min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#111827] to-[#0f172a] text-gray-300 py-24 px-4 sm:px-6 md:px-10 lg:px-12 relative"
    >
      {/* Title */}
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 drop-shadow-[0_0_20px_rgba(255,140,0,0.5)]">
        Certifications
      </h2>
      <p className="text-gray-400 mb-16 text-center max-w-2xl mx-auto text-lg">
        Professional certifications and achievements
      </p>

      {/* Table Container */}
      <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/20 border border-indigo-500/20 backdrop-blur-md bg-gradient-to-br from-slate-900/60 via-indigo-950/40 to-slate-950/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gradient-to-r from-orange-600/90 via-pink-600/90 to-purple-700/90 text-white">
              <tr>
                <th className="py-5 px-4 sm:px-6 font-semibold text-base sm:text-lg">Certificate Name</th>
                <th className="py-5 px-4 sm:px-6 font-semibold text-base sm:text-lg">Institution</th>
                <th className="py-5 px-4 sm:px-6 font-semibold text-base sm:text-lg">Date</th>
                <th className="py-5 px-4 sm:px-6 font-semibold text-center text-base sm:text-lg">Link</th>
              </tr>
            </thead>
            <tbody>
              {certificates.map((cert, index) => (
                <tr
                  key={index}
                  className="group bg-gray-950/40 hover:bg-gray-900/80 transition-all duration-300 border-b border-gray-800/50 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/10"
                >
                  <td className="py-5 px-4 sm:px-6 font-medium text-gray-200 group-hover:text-orange-300 transition-colors text-sm sm:text-base">
                    {cert.name}
                  </td>
                  <td className="py-5 px-4 sm:px-6 text-gray-400 group-hover:text-gray-300 transition-colors text-sm sm:text-base">{cert.institution}</td>
                  <td className="py-5 px-4 sm:px-6 text-gray-400 group-hover:text-gray-300 transition-colors text-sm sm:text-base">{cert.date}</td>
                  <td className="py-5 px-4 sm:px-6 text-center">
                    <a
                      href={cert.link}
                      className="inline-block px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-purple-600 text-white font-semibold text-xs sm:text-sm transition-all duration-300 hover:from-orange-400 hover:to-purple-500 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/40"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Certificate
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Certificates;