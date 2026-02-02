import { motion } from "framer-motion";
import { FaBookOpen, FaCode, FaReact, FaStar, FaTrophy, FaCertificate, FaJs, FaGithub, FaQuoteLeft } from "react-icons/fa";

const milestones = [
    {
        icon: FaBookOpen,
        title: "Started Learning Programming",
        desc: "Began my journey with C language and basic programming concepts.",
    },
    {
        icon: FaCode,
        title: "Web Development Discovery",
        desc: "Fell in love with HTML, CSS, and creating visual interfaces.",
    },
    {
        icon: FaReact,
        title: "First React Project",
        desc: "Built my first interactive web application using React.js.",
    },
    {
        icon: FaStar,
        title: "Joined Sunrise Institute",
        desc: "Enrolled in Full Stack Development training program.",
    },
    {
        icon: FaTrophy,
        title: "Portfolio Creation",
        desc: "Designed and developed this modern portfolio website.",
    },
];

const certificates = [
    { title: "Web Development Fundamentals", type: "Online Course", year: "2023", icon: FaCertificate },
    { title: "JavaScript Essentials", type: "Self-Learning", year: "2023", icon: FaJs },
    { title: "React.js Basics", type: "Online Course", year: "2024", icon: FaReact },
    { title: "Git & GitHub", type: "Self-Learning", year: "2024", icon: FaGithub },
];

const leftVariant = {
    hidden: { opacity: 0, x: -80 },
    visible: { opacity: 1, x: 0 },
};

const rightVariant = {
    hidden: { opacity: 0, x: 80 },
    visible: { opacity: 1, x: 0 },
};

 function JourneyContent() {
    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20  text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16">
                {/* Milestones */}
                <div>
                    <h2 className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8 flex items-center gap-2">
                        🚀 Milestones
                    </h2>
                    <div className="space-y-6">
                        {milestones.map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={i}
                                    variants={leftVariant}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: false }}
                                    transition={{ duration: 0.6, delay: i * 0.1 }}
                                    className=" flex flex-col sm:flex-row sm:items-center sm:justify-between items-start gap-4 sm:gap-5 "
                                >
                                    <div className="p-3 rounded-lg bg-cyan-500/20 text-cyan-400 mt-1">
                                        <Icon />
                                    </div>
                                    <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-md p-4 sm:p-5  w-full transition-all duration-300 ease-out hover:scale-[1.02] hover:border-white hover:shadow-[0_0px_30px_rgba(34,211,238,0.15)]">
                                        <h3 className="font-semibold">{item.title}</h3>
                                        <p className="text-sm text-white/70 mt-1">{item.desc}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Certificates */}
                <div>
                    <h2 className="text-2xl font-semibold mb-8 flex items-center gap-2">
                        🎓 Certificates & Learning
                    </h2>
                    <div className="space-y-6">
                        {certificates.map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={i}
                                    variants={rightVariant}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: false }}
                                    transition={{ duration: 0.6, delay: i * 0.1 }}
                                    className="  flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4  rounded-xl border border-white/10 bg-white/5 backdrop-blur-md p-4 sm:p-5 transition-all duration-300 ease-out hover:scale-[1.02] hover:border-white hover:shadow-[0_0px_30px_rgba(34,211,238,0.15)]"
                                >
                                    <div className="flex items-center gap-4 ">
                                        <div className="p-3 rounded-lg bg-cyan-500/20 text-cyan-400">
                                            <Icon />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">{item.title}</h3>
                                            <p className="text-sm text-white/60">{item.type}</p>
                                        </div>
                                    </div>
                                    <span className="text-sm px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400">
                                        {item.year}
                                    </span>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Quote */}
                    <motion.div
                        variants={rightVariant}
                        initial="hidden"
                        whileInView="visible"   
                        viewport={{ once: false }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="  mt-6 sm:mt-8 p-5 sm:p-6  rounded-2xl bg-linear-to-r from-cyan-400 to-blue-500 text-black transition-all duration-300 ease-out hover:scale-1.02] hover:shadow-[0_0px_20px_rgba(59,130,246,0.35)] "
                    >
                        <FaQuoteLeft className="text-2xl mb-2" />
                        <p className="font-semibold">Every expert was once a beginner</p>
                        <p className="text-sm mt-2">
                            I believe in continuous learning and improvement. Every day brings new opportunities to grow.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default JourneyContent