import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "../../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-32 px-8 bg-[#050816]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="uppercase tracking-[5px] text-cyan-400"
        >
          Portfolio
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-5xl font-black text-white mt-4"
        >
          Featured Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-gray-400 mt-6 max-w-3xl leading-8"
        >
          A collection of AI-powered and full-stack applications that
          showcase my passion for solving real-world problems using
          modern web technologies and intelligent software solutions.
        </motion.p>

        {/* Projects */}

        <div className="grid lg:grid-cols-2 gap-10 mt-20">

          {projects.map((project, index) => (

            <Tilt
              key={project.title}
              glareEnable
              glareMaxOpacity={0.2}
              scale={1.02}
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
            >

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -10 }}
                className="rounded-3xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-xl hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500"
              >

                {/* Image */}

                <div className="overflow-hidden">

                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover transition duration-700 hover:scale-110"
                    />
                  ) : (
                    <div className="h-64 flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 text-white text-3xl font-bold">
                      {project.title}
                    </div>
                  )}

                </div>

                {/* Content */}

                <div className="p-8">

                  {project.featured && (
                    <span className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-2 rounded-full text-sm font-semibold text-black shadow-lg">
                      ⭐ Featured
                    </span>
                  )}

                  <h3 className="text-3xl font-bold text-white mt-6">
                    {project.title}
                  </h3>

                  {project.featured && (
                    <div className="mt-4 inline-flex items-center gap-2 bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-xs px-3 py-1 rounded-full">
                      🤖 AI Powered
                    </div>
                  )}

                  <p className="text-gray-400 mt-5 leading-7">
                    {project.description}
                  </p>

                  {/* Tech Stack */}

                  <div className="flex flex-wrap gap-3 mt-8">

                    {project.tech.map((item) => (

                      <span
                        key={item}
                        className="bg-indigo-500/10 border border-indigo-500/30 text-cyan-300 px-4 py-2 rounded-full text-sm"
                      >
                        {item}
                      </span>

                    ))}

                  </div>

                  {/* Buttons */}

                  <div className="flex flex-wrap gap-4 mt-8">

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-500 transition duration-300"
                    >
                      <FaGithub />
                      View Code
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 border border-cyan-400/40 text-cyan-300 px-6 py-3 rounded-xl hover:bg-cyan-500 hover:text-black transition duration-300"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>

                  </div>

                </div>

              </motion.div>

            </Tilt>

          ))}

        </div>

      </div>
    </section>
  );
}