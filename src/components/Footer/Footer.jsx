import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#030712] border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          <div>

            <h2 className="text-3xl font-black text-white">
              DHARUN RAJ
            </h2>

            <p className="text-gray-400 mt-3">
              Full Stack Developer • AI Enthusiast
            </p>

          </div>

          <div className="flex gap-5 text-2xl">

            <a
              href="https://github.com/yourgithub"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/yourlinkedin"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:yourmail@gmail.com"
              className="text-gray-400 hover:text-cyan-400 transition"
            >
              <FaEnvelope />
            </a>

          </div>

        </div>

        <div className="mt-10 border-t border-white/10 pt-8 text-center text-gray-500">

          <p className="flex justify-center items-center gap-2">
            Made with <FaHeart className="text-red-500" /> using React,
            Tailwind CSS & Framer Motion
          </p>

          <p className="mt-4">
            © {year} Dharun Raj. All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}