import React from 'react'
import { motion } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane, FaCircle } from "react-icons/fa";

const leftVariant = {
    hidden: { opacity: 0, x: -80 },
    visible: { opacity: 1, x: 0 },
};

function Info() {
    return (
        <div>
            <div className="space-y-6">
                <motion.div
                    variants={leftVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false }}
                    transition={{ duration: 0.6 }}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md p-5 transition-all duration-300 ease-out hover:scale-[1.02] hover:border-white hover:shadow-[0_0px_30px_rgba(34,211,238,0.15)] "
                >
                    <div className="p-3 rounded-lg bg-cyan-500/20 text-cyan-400">
                        <FaEnvelope />
                    </div>
                    <div>
                        <p className="text-sm text-white/60">Email</p>
                        <p className="font-medium">12hastivekariya@example.com</p>
                    </div>
                </motion.div>

                <motion.div
                    variants={leftVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md p-5 transition-all duration-300 ease-out hover:scale-[1.02] hover:border-white hover:shadow-[0_0px_30px_rgba(34,211,238,0.15)]"
                >
                    <div className="p-3 rounded-lg bg-purple-500/20 text-purple-400">
                        <FaMapMarkerAlt />
                    </div>
                    <div>
                        <p className="text-sm text-white/60">Location</p>
                        <p className="font-medium">Gujarat, India</p>
                    </div>
                </motion.div>

                <motion.div
                    variants={leftVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md p-5 transition-all duration-300 ease-out hover:scale-[1.02] hover:border-white hover:shadow-[0_0px_30px_rgba(34,211,238,0.15)]"
                >
                    <div className="p-3 rounded-lg bg-cyan-500/20 text-cyan-400">
                        <FaPhoneAlt />
                    </div>
                    <div>
                        <p className="text-sm text-white/60">Phone</p>
                        <p className="font-medium">Available on request</p>
                    </div>
                </motion.div>

                <motion.div
                    variants={leftVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md p-5 transition-all duration-300 ease-out hover:scale-[1.02] hover:border-white hover:shadow-[0_0px_30px_rgba(34,211,238,0.15)]"
                >
                    <FaCircle className="text-green-400 text-xs" />
                    <p className="font-medium">Available for opportunities</p>
                </motion.div>
            </div>
        </div>
    )
}

export default Info
