import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[99999] bg-[#050816] flex flex-col items-center justify-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-black text-white"
      >
        DHARUN <span className="text-cyan-400">RAJ</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-gray-400 mt-4 tracking-[4px]"
      >
        FULL STACK DEVELOPER
      </motion.p>

      <motion.div
        className="mt-10 h-1 w-64 rounded-full bg-white/10 overflow-hidden"
      >
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{
            repeat: Infinity,
            duration: 1.4,
            ease: "linear",
          }}
        />
      </motion.div>
    </div>
  );
}