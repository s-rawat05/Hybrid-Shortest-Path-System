import { motion } from "framer-motion";

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#020617] z-50">
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1.1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <h1 className="text-5xl font-bold text-cyan-400 tracking-widest">
          ⚡ HSPS
        </h1>

        <p className="mt-4 text-gray-400 text-lg">
          Hybrid Shortest Path System
        </p>
      </motion.div>
    </div>
  );
}