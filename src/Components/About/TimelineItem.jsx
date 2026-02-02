import React from 'react'
import { motion } from 'framer-motion';


const TimelineItem = ({ icon, label, title, subtitle, desc, color }) => {

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      // viewport={{ once: true }}
      transition={{ duration: 0.5}}
      // whileHover={{
      //   x: 6,
      //   // boxShadow: "0 0 30px rgba(168,85,247,0.3)",
      // }}
      className="relative mb-12"
    >
      <div
        className={`absolute -left-[5.1rem] top-1 w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center ${color}`}
      >
        {icon}
      </div>

      <p className={`text-sm mb-2 ml-1 ${color}`}>{label}</p>

      <motion.div
        whileHover={{
          x: 6,
          boxShadow: "0 0 2px 2px oklch(86.5% 0.127 207.078)",
        }}
        className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5">
        <h4 className="font-semibold">{title}</h4>
        <p className="text-sm text-gray-400">{subtitle}</p>
        <p className="text-sm text-gray-500 mt-2">{desc}</p>
      </motion.div>
    </motion.div>
  );
};


export default TimelineItem
