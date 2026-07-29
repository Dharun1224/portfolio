import profile from "../../assets/profile.png";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaDownload,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050816]"
    >
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[140px] top-[-150px] left-[-150px]" />
      <div className="absolute w-[450px] h-[450px] rounded-full bg-cyan-500/20 blur-[130px] bottom-[-150px] right-[-150px]" />

      <div className="max-w-7xl w-full mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center z-10">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-cyan-400 font-medium mb-4 text-lg">
            👋 Hello, I'm
          </p>

          <h1 className="text-6xl md:text-7xl font-black text-white leading-tight">
            DHARUN
            <br />
            <span className="text-indigo-500">RAJ</span>
          </h1>

          <div className="mt-6 text-3xl font-semibold text-gray-300 h-14">
            <TypeAnimation
              sequence={[
                "AI Powered Full Stack Developer",
                2000,
                "React Developer",
                2000,
                "Node.js Developer",
                2000,
                "AI Enthusiast",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-400 text-lg mt-6 max-w-xl leading-8">
            Building modern web applications with React, Node.js, MongoDB and
            AI to solve real-world problems.
          </p>

          {/* Buttons */}
          <div className="flex gap-5 mt-10 flex-wrap">
            <a
              href="#projects"
              className="bg-gradient-to-r from-cyan-500 to-indigo-600 hover:scale-105 transition duration-300 px-8 py-4 rounded-xl text-white font-semibold flex items-center gap-3"
            >
              🚀 View Projects
              <FaArrowRight />
            </a>

            <a
              href="/resume.pdf"
              download
              className="border border-cyan-400 hover:bg-cyan-500 hover:text-black transition duration-300 px-8 py-4 rounded-xl text-cyan-300 font-semibold flex items-center gap-3"
            >
              📄 Resume
              <FaDownload />
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-10 text-3xl">
            <a
              href="https://github.com/Dharun1224"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition hover:scale-125"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/dharunraj12"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition hover:scale-125"
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-cyan-500 blur-[120px] opacity-30" />

            <motion.img
              src={profile}
              alt="Dharun Raj"
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative
                w-[400px]
                h-[400px]
                object-cover
                object-top
                rounded-full
                border-4
                border-cyan-400
                shadow-[0_0_60px_rgba(34,211,238,0.35)]"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll Down */}
      <motion.div
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
        }}
        className="absolute bottom-10 text-gray-400"
      >
        Scroll Down ↓
      </motion.div>
    </section>
  );
}