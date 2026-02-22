import { motion } from "framer-motion";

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
      className="w-full py-24 px-4 sm:px-6 md:px-10 lg:px-12 relative"
    >
      {/* Title */}
      <h2 className="text-5xl font-extrabold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-white">
        Certifications
      </h2>
      <p className="text-gray-400 text-lg text-center max-w-2xl mx-auto mb-16">
        Professional certifications and achievements
      </p>

      {/* Certificate Cards - Desktop Grid */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {certificates.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ 
              translateY: -8,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            transition={{ 
              duration: 0.5, 
              delay: index * 0.1,
              ease: "easeOut"
            }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-orange-400/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[300px]"
          >
            {/* Content Area */}
            <div>
              {/* Certificate Name */}
              <h3 className="text-xl font-bold text-white line-clamp-2 leading-tight">
                {cert.name}
              </h3>
              
              {/* Institution */}
              <p className="text-sm text-gray-400 mt-2">
                {cert.institution}
              </p>
              
              {/* Date Badge */}
              <div className="inline-block px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-semibold mt-3">
                {cert.date}
              </div>
            </div>
            
            {/* View Certificate Button */}
            <motion.a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 w-full rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium py-2.5 transition-all duration-300 text-center"
            >
              View Certificate
            </motion.a>
          </motion.div>
        ))}
      </div>

      {/* Certificate Cards - Mobile Horizontal Scroll */}
      <div className="md:hidden overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 snap-x snap-mandatory py-4">
          {[0, 2, 4].map((startIndex) => (
            <div key={startIndex} className="flex-shrink-0 snap-start w-[85%]">
              <div className="flex flex-col gap-4">
                {certificates.slice(startIndex, startIndex + 2).map((cert, cardIndex) => (
                  <motion.div
                    key={`${startIndex}-${cardIndex}`}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ 
                      translateY: -8,
                      transition: { duration: 0.3, ease: "easeOut" }
                    }}
                    transition={{ 
                      duration: 0.5, 
                      delay: (startIndex + cardIndex) * 0.1,
                      ease: "easeOut"
                    }}
                    viewport={{ once: true }}
                    className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-orange-400/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[300px]"
                  >
                    {/* Content Area */}
                    <div>
                      {/* Certificate Name */}
                      <h3 className="text-xl font-bold text-white line-clamp-2 leading-tight">
                        {cert.name}
                      </h3>
                      
                      {/* Institution */}
                      <p className="text-sm text-gray-400 mt-2">
                        {cert.institution}
                      </p>
                      
                      {/* Date Badge */}
                      <div className="inline-block px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-semibold mt-3">
                        {cert.date}
                      </div>
                    </div>
                    
                    {/* View Certificate Button */}
                    <motion.a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="mt-6 w-full rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium py-2.5 transition-all duration-300 text-center"
                    >
                      View Certificate
                    </motion.a>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hide scrollbar styles */}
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

export default Certificates;