import { FaLinkedin, FaGithub } from "react-icons/fa";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ message: "", isError: false });

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ message: "", isError: false });

    const currentTime = new Date().toLocaleTimeString();

    const formData = new FormData(form.current);
    formData.append("time", currentTime);

    const formObject = Object.fromEntries(formData);

    emailjs
      .send(
        "service_7p2bf87",
        "template_53051im",
        formObject,
        "LJOqgwxeXaiS5c5hT"
      )
      .then(
        () => {
          setSubmitStatus({ message: "Message sent successfully!", isError: false });
          form.current.reset();
        },
        () => {
          setSubmitStatus({ message: "Failed to send message. Please check your internet connection.", isError: true });
        }
      )
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section
      id="contact"
      className="w-full py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-8 flex flex-col items-center relative"
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 drop-shadow-[0_0_20px_rgba(255,140,0,0.5)]">
        Get In Touch 💬
      </h2>

      <p className="text-gray-400 text-center max-w-2xl mb-8 text-sm sm:text-base md:text-lg">
        Whether you have a question, collaboration idea, or just want to say hi — 
        I'd love to hear from you.
      </p>

      <div className="flex space-x-4 sm:space-x-6 mb-8">
        <a
          href="https://www.linkedin.com/in/dharaneeshguhan-t-a36140284"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 sm:p-4 rounded-xl bg-gray-800/50 backdrop-blur-sm text-gray-300 hover:text-orange-400 text-2xl sm:text-3xl transition-all duration-300 hover:scale-125 hover:bg-gray-700/60 border border-gray-700/50 hover:border-orange-500/60 shadow-lg hover:shadow-xl hover:shadow-orange-500/30 hover:shadow-2xl"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/Dharaneeshguhan/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 sm:p-4 rounded-xl bg-gray-800/50 backdrop-blur-sm text-gray-300 hover:text-orange-400 text-2xl sm:text-3xl transition-all duration-300 hover:scale-125 hover:bg-gray-700/60 border border-gray-700/50 hover:border-orange-500/60 shadow-lg hover:shadow-xl hover:shadow-orange-500/30 hover:shadow-2xl"
        >
          <FaGithub />
        </a>
      </div>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="bg-gradient-to-br from-indigo-950/40 via-purple-950/30 to-slate-900/50 backdrop-blur-xl border border-indigo-500/30 p-6 sm:p-8 rounded-2xl w-full max-w-xl md:max-w-2xl shadow-[0_10px_40px_rgba(0,0,0,0.35)] shadow-indigo-500/20"
      >
        <label className="block mb-3 text-sm font-semibold text-gray-300">Message Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter your subject..."
          required
          className="w-full p-3 md:p-4 rounded-xl bg-gray-800/80 border border-gray-700/50 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500/50 outline-none mb-4 transition-all duration-300 hover:border-gray-600"
        />

        <label className="block mb-3 text-sm font-semibold text-gray-300">Your Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name..."
          required
          className="w-full p-3 md:p-4 rounded-xl bg-gray-800/80 border border-gray-700/50 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500/50 outline-none mb-4 transition-all duration-300 hover:border-gray-600"
        />

        <label className="block mb-3 text-sm font-semibold text-gray-300">Your Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email..."
          required
          className="w-full p-3 md:p-4 rounded-xl bg-gray-800/80 border border-gray-700/50 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500/50 outline-none mb-4 transition-all duration-300 hover:border-gray-600"
        />

        <label className="block mb-3 text-sm font-semibold text-gray-300">Your Message</label>
        <textarea
          name="message"
          rows="5"
          placeholder="Write your message..."
          required
          className="w-full p-3 md:p-4 rounded-xl bg-gray-800/80 border border-gray-700/50 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500/50 outline-none mb-4 transition-all duration-300 hover:border-gray-600 resize-none"
        ></textarea>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-3 bg-gradient-to-r from-orange-500 to-purple-600 text-white font-bold rounded-xl hover:from-orange-600 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/50 hover:scale-[1.02] active:scale-[0.98] ${
            isSubmitting ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {isSubmitting ? "Sending..." : "Send Message 🚀"}
        </button>

        {submitStatus.message && (
          <div
            className={`mt-6 text-center text-sm font-medium p-3 rounded-lg ${
              submitStatus.isError ? "text-red-400 bg-red-500/10 border border-red-500/30" : "text-green-400 bg-green-500/10 border border-green-500/30"
            }`}
          >
            {submitStatus.message}
          </div>
        )}
      </form>

      <div className="mt-12 text-gray-400 text-center max-w-2xl">
        <p className="text-sm sm:text-base md:text-lg leading-relaxed">
          Thank you for visiting my portfolio. Feel free to reach out if you
          have opportunities or collaborations in mind!
        </p>
      </div>
    </section>
  );
};

export default Contact;
