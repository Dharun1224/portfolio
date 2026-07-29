import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaJava,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiFirebase,
  SiPostman,
  SiVite,
} from "react-icons/si";

const skills = [
  {
    icon: <FaReact />,
    name: "React",
    level: 95,
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: <SiJavascript />,
    name: "JavaScript",
    level: 94,
    color: "from-yellow-400 to-orange-500",
  },
  {
    icon: <FaNodeJs />,
    name: "Node.js",
    level: 90,
    color: "from-green-500 to-lime-400",
  },
  {
    icon: <SiExpress />,
    name: "Express",
    level: 88,
    color: "from-gray-500 to-gray-300",
  },
  {
    icon: <SiMongodb />,
    name: "MongoDB",
    level: 90,
    color: "from-green-600 to-green-400",
  },
  {
    icon: <SiMysql />,
    name: "MySQL",
    level: 85,
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: <FaPython />,
    name: "Python",
    level: 80,
    color: "from-indigo-500 to-blue-500",
  },
  {
    icon: <FaJava />,
    name: "Java",
    level: 75,
    color: "from-red-500 to-orange-500",
  },
  {
    icon: <FaHtml5 />,
    name: "HTML",
    level: 98,
    color: "from-orange-500 to-red-500",
  },
  {
    icon: <FaCss3Alt />,
    name: "CSS",
    level: 95,
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: <SiTailwindcss />,
    name: "Tailwind",
    level: 96,
    color: "from-cyan-500 to-teal-500",
  },
  {
    icon: <FaGitAlt />,
    name: "Git",
    level: 85,
    color: "from-red-500 to-orange-500",
  },
  {
    icon: <FaGithub />,
    name: "GitHub",
    level: 90,
    color: "from-gray-600 to-gray-400",
  },
  {
    icon: <SiFirebase />,
    name: "Firebase",
    level: 80,
    color: "from-yellow-500 to-orange-400",
  },
  {
    icon: <SiPostman />,
    name: "Postman",
    level: 90,
    color: "from-orange-500 to-red-400",
  },
  {
    icon: <SiVite />,
    name: "Vite",
    level: 92,
    color: "from-purple-500 to-pink-500",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-32 px-8 bg-[#050816]"
    >
      <div className="max-w-7xl mx-auto">

        <motion.p
          initial={{opacity:0,y:30}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          className="text-cyan-400 uppercase tracking-[5px]"
        >
          Skills
        </motion.p>

        <motion.h2
          initial={{opacity:0,y:30}}
          whileInView={{opacity:1,y:0}}
          transition={{delay:.2}}
          viewport={{once:true}}
          className="text-5xl font-black text-white mt-4"
        >
          Technologies I Work With
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {skills.map((skill,index)=>(
            <motion.div
              key={skill.name}
              initial={{opacity:0,y:60}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true}}
              transition={{delay:index*0.05}}
              whileHover={{
                scale:1.05,
                y:-8,
              }}
              className="relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-7 group hover:border-cyan-400/40 transition-all duration-300"
            >

              <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-15 transition`} />

              <div className="relative z-10">

                <div className="text-5xl text-white mb-6">
                  {skill.icon}
                </div>

                <div className="flex justify-between mb-3">

                  <h3 className="text-xl text-white font-semibold">
                    {skill.name}
                  </h3>

                  <span className="text-cyan-400">
                    {skill.level}%
                  </span>

                </div>

                <div className="h-2 rounded-full bg-gray-700 overflow-hidden">

                  <motion.div
                    initial={{width:0}}
                    whileInView={{width:`${skill.level}%`}}
                    viewport={{once:true}}
                    transition={{
  duration:1,
  ease:"easeOut",
}}
                    className={`h-full bg-gradient-to-r ${skill.color}`}
                  />

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}