import { motion } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane, FaCircle } from "react-icons/fa";
import Info from "./Info";

const leftVariant = {
    hidden: { opacity: 0, x: -80 },
    visible: { opacity: 1, x: 0 },
};

function Form() {
    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16">
                {/* Left Info */}
                <Info />

                {/* Right Form */}
                <motion.div
                    variants={leftVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md   p-6 sm:p-8  transition-all duration-300 ease-out hover:border-cyan-400  hover:shadow-[0_0px_30px_rgba(34,211,238,0.15)]"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <div>
                            <label className="text-sm text-white/70">Name</label>
                            <input
                                type="text"
                                placeholder="Your name"
                                className="mt-2 w-full rounded-lg bg-black/20 border border-white/10 px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                            />
                        </div>
                        <div>
                            <label className="text-sm text-white/70">Email</label>
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="mt-2 w-full rounded-lg bg-black/20 border border-white/10 px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                            />
                        </div>
                    </div>

                    <div className="mt-3 sm:mt-4">
                        <label className="text-sm text-white/70">Subject</label>
                        <input
                            type="text"
                            placeholder="What's this about?"
                            className="mt-2 w-full rounded-lg bg-black/20 border border-white/10 px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                        />
                    </div>

                    <div className="mt-3 sm:mt-4">
                        <label className="text-sm text-white/70">Message</label>
                        <textarea
                            rows="5"
                            placeholder="Tell me about your project or just say hi..."
                            className="mt-2 w-full rounded-lg bg-black/20 border border-white/10 px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 resize-none"
                        />
                    </div>

                    <motion.button
                        whileTap={{ scale: 0.8 }}
                        className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-cyan-400 to-blue-500 py-3 text-black font-medium transition-all duration-300"
                    >
                        Send Message <FaPaperPlane />
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
}

export default Form