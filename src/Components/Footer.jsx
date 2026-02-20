const Footer = () => {
    return (
      <footer className="w-full bg-gradient-to-b from-slate-950 via-indigo-950/20 to-black text-gray-300 py-8 px-4 sm:px-6 md:px-10 lg:px-12 flex flex-col md:flex-row items-center justify-between border-t border-indigo-500/20">
        
        <p className="text-sm sm:text-base text-center md:text-left mb-4 md:mb-0 text-gray-400">
          © {new Date().getFullYear()} Dharaneeshguhan T. All rights reserved.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm">
          <a href="#home" className="hover:text-orange-400 transition-colors duration-300 font-medium px-2 py-1 rounded-lg hover:bg-gray-800/50">Home</a>
          <a href="#skills" className="hover:text-orange-400 transition-colors duration-300 font-medium px-2 py-1 rounded-lg hover:bg-gray-800/50">Skills</a>
          <a href="#projects" className="hover:text-orange-400 transition-colors duration-300 font-medium px-2 py-1 rounded-lg hover:bg-gray-800/50">Projects</a>
          <a href="#experience" className="hover:text-orange-400 transition-colors duration-300 font-medium px-2 py-1 rounded-lg hover:bg-gray-800/50">Experience</a>
          <a href="#contact" className="hover:text-orange-400 transition-colors duration-300 font-medium px-2 py-1 rounded-lg hover:bg-gray-800/50">Contact</a>
        </div>
  
      </footer>
    );
  };
  
  export default Footer;