import React from "react";
import { motion } from "motion/react";

const LoadingPage = () => {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-slate-950 text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-lg font-bold shadow-lg shadow-sky-500/25">
          PP
        </div>
        <h1 className="text-4xl font-signature capitalize">Prabhat Poddar</h1>
      </motion.div>
    </div>
  );
};

export default LoadingPage;
