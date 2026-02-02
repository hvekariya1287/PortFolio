import React from 'react'
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

function Buttons() {
    return (
        <div>
            <motion.div
                variants={itemVariants}
                className="mt-10 flex flex-wrap items-center justify-center gap-6">
                <Link to="/contact">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => navigate("/contact")}
                        className="px-8 py-3 rounded-full bg-cyan-400 text-black font-semibold shadow-lg hover:bg-cyan-300 transition"
                    >
                        Get In Touch
                    </motion.button>
                </Link>

                <motion.button
                    whileTap={{ scale: 0.9 }}
                    className="px-8 py-3 rounded-full border border-cyan-400 text-cyan-400 font-semibold shadow-lg hover:bg-cyan-400 hover:text-black transition"
                >
                    Download CV
                </motion.button>
            </motion.div>
        </div>
    )
}

export default Buttons
