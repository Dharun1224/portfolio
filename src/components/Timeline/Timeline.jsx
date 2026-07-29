import { motion } from "framer-motion";

const timeline = [
  {
    year: "2023",
    title: "🚀 Started My Tech Journey",
    desc: "Began my journey in Computer Science by learning programming fundamentals and exploring modern web technologies.",
  },
  {
    year: "2024",
    title: "🎨 Frontend Development",
    desc: "Built responsive and interactive web applications using HTML, CSS, JavaScript, React.js, and Tailwind CSS.",
  },
  {
    year: "2025",
    title: "⚙️ Full Stack Development",
    desc: "Expanded into backend development using Node.js, Express.js, MongoDB, REST APIs, authentication, and database design.",
  },
  {
    year: "2026",
    title: "🤖 AI-Powered Applications",
    desc: "Developed intelligent full-stack applications by integrating Generative AI, including FinMate AI and AI Skin Cancer Detection.",
  },
  {
    year: "2026",
    title: "💼 Ready for Full Stack Developer Role",
    desc: "Prepared to contribute as a Full Stack Developer by building scalable AI-powered web applications with modern technologies.",
  },
];

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="relative bg-[#050816] py-32 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-400 uppercase tracking-[5px]"
        >
          Journey
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-5xl font-black text-white mt-4"
        >
          My Timeline
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-gray-400 mt-6 max-w-3xl leading-8"
        >
          Every year of my journey has been focused on learning modern
          technologies, building real-world projects, and preparing
          myself to develop scalable AI-powered web applications.
        </motion.p>

        {/* Timeline */}
        <div className="relative mt-20">

          {/* Center Line */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-1 bg-gradient-to-b from-indigo-500 via-cyan-400 to-indigo-500 -translate-x-1/2"></div>

          {timeline.map((item, index) => (
            <motion.div
              key={`${item.year}-${index}`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className={`relative flex flex-col md:flex-row items-center mb-20 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Card */}
              <div className="w-full md:w-1/2 px-4">
                <motion.div
                  whileHover={{
                    y: -8,
                    scale: 1.03,
                  }}
                  transition={{ duration: 0.3 }}
                  className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 hover:border-cyan-400/40 transition-all duration-300"
                >
                  <h3 className="text-indigo-400 text-3xl font-black">
                    {item.year}
                  </h3>

                  <h4 className="text-white text-2xl font-bold mt-4">
                    {item.title}
                  </h4>

                  <p className="text-gray-400 mt-5 leading-8">
                    {item.desc}
                  </p>
                </motion.div>
              </div>

              {/* Timeline Dot */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2">
                <div className="w-6 h-6 rounded-full bg-cyan-400 border-4 border-[#050816] shadow-lg shadow-cyan-400/50"></div>
              </div>

              {/* Empty Side */}
              <div className="hidden md:block md:w-1/2"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}