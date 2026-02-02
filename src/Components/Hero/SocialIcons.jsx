import React from 'react'
import { Link, useNavigate } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

function SocialIcons() {
  return (
    <div>
       {/* Social Icons */}
        <motion.div
          variants={itemVariants}
          className="mt-12 flex justify-center gap-6"
        >
          {[FaGithub, FaLinkedinIn, FaEnvelope].map((Icon, idx) => (
            <motion.div
              key={idx}
              whileTap={{ scale: 0.8 }}
              className="w-11 h-11 flex items-center justify-center rounded-full border border-white text-white shadow-md hover:text-cyan-400 hover:border-cyan-400 transition"
            >
              <Icon />
            </motion.div>
          ))}
        </motion.div>
    </div>
  )
}

export default SocialIcons
