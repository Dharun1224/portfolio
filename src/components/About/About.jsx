import { motion } from "framer-motion";
import {
  FaCode,
  FaBrain,
  FaLaptopCode,
  FaRocket,
} from "react-icons/fa";

const cards = [
  {
    icon: <FaRocket />,
    title: "Projects",
    value: "10+",
  },
  {
    icon: <FaCode />,
    title: "Technologies",
    value: "15+",
  },
  {
    icon: <FaBrain />,
    title: "AI Projects",
    value: "3+",
  },
  {
    icon: <FaLaptopCode />,
    title: "Coding Hours",
    value: "1000+",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-32 px-6 bg-[#050816]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="uppercase tracking-[5px] text-cyan-400 mb-3"
        >
          About Me
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-black text-white"
        >
          Building{" "}
          <span className="text-indigo-500">
            AI Powered Web Applications
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          viewport={{ once: true }}
          className="mt-8 max-w-3xl text-lg leading-8 text-gray-400"
        >
          I'm a passionate Full Stack Developer focused on building
          scalable web applications and AI-powered solutions using
          React, Node.js, Express, MongoDB and Generative AI.
          I love solving real-world problems through clean UI,
          efficient backend architecture and modern technologies.
        </motion.p>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 group"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-br from-indigo-600/20 to-cyan-500/20"></div>

              <div className="relative z-10">
                <div className="text-5xl text-indigo-400 mb-6">
                  {card.icon}
                </div>

                <h3 className="text-5xl font-black text-white">
                  {card.value}
                </h3>

                <p className="mt-3 text-gray-400">
                  {card.title}
                </p>
              </div>
            </motion.div>
          ))}

        </div>

        {/* Why Hire Me */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-24 rounded-3xl border border-white/10 bg-gradient-to-r from-indigo-600/20 to-cyan-500/20 p-10"
        >
          <h3 className="text-3xl font-bold text-white mb-8">
            Why Hire Me?
          </h3>

          <div className="grid md:grid-cols-3 gap-8">

            <div>
              <h4 className="text-xl font-semibold text-white mb-3">
                🚀 Full Stack Development
              </h4>

              <p className="text-gray-400">
                Build responsive, scalable and production-ready web
                applications using React, Node.js, Express and MongoDB.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-white mb-3">
                🤖 AI Integration
              </h4>

              <p className="text-gray-400">
                Integrate Generative AI, chatbots and intelligent
                automation into modern applications.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-white mb-3">
                ⚡ Fast Learner
              </h4>

              <p className="text-gray-400">
                Passionate about learning new technologies and building
                high-quality software with clean architecture.
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}