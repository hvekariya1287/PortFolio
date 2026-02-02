import React from 'react'
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

function Intro() {
    return (
        <div>
            {/* Heading */}
            <motion.h1
                viewport={{ once: false }}
                variants={itemVariants}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-white"
            >
                Hi, I'm <span className="text-cyan-400">Hasti</span>
            </motion.h1>

            {/* Sub Heading */}
            <motion.h2
                viewport={{ once: false }}
                variants={itemVariants}
                className="mt-4 text-xl md:text-2xl font-semibold"
            >
                <span className="bg-linear-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    Full Stack Developer
                </span>
                <span className="text-gray-400"> • BSc. IT Student</span>
            </motion.h2>

            {/* Description */}
            <motion.p
                viewport={{ once: false }}
                variants={itemVariants}
                className="mt-6 text-gray-400 max-w-2xl mx-auto leading-relaxed"
            >
                Passionate about creating beautiful, modern web experiences with
                smooth animations and clean code. Currently learning Full Stack
                Development at Sunrise Institute.
            </motion.p>
        </div>
    )
}

export default Intro
