import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaPython, FaGithub, FaJs, FaDatabase, FaCode, FaBolt, FaCss3Alt } from "react-icons/fa";
import SkillHead from "./SkillHead"
import { forwardRef } from "react";

const skills = [
    // Frontend
    { title: "React.js", percent: 92, icon: FaReact, color: "from-cyan-400 to-blue-500" },
    { title: "JavaScript (ES6+)", percent: 88, icon: FaJs, color: "from-yellow-400 to-amber-500" },
    { title: "Tailwind CSS", percent: 90, icon: FaCss3Alt, color: "from-sky-400 to-cyan-400" },

    // Backend
    { title: "Node.js", percent: 85, icon: FaNodeJs, color: "from-green-400 to-emerald-500" },
    { title: "SQL Databases", percent: 73, icon: FaDatabase, color: "from-blue-400 to-indigo-500" },
    { title: "Python", percent: 79, icon: FaPython, color: "from-yellow-400 to-green-500" },

    // Tools & Workflow
    { title: "Git & GitHub", percent: 89, icon: FaGithub, color: "from-slate-400 to-slate-600" },
    { title: "VS Code", percent: 92, icon: FaCode, color: "from-blue-500 to-cyan-400" },
    { title: "REST APIs", percent: 94, icon: FaBolt, color: "from-purple-400 to-indigo-500" },
];


const container = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.15 },
    },
};

const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
};

function Skill(props, ref) {
    return (
        <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-10"
            ref={ref}
        >
            <SkillHead />
            <div className="max-w-7xl mx-auto">
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false , amount: 0.3}}
                    className="flex flex-wrap items-center justify-center gap-6"
                >
                    {skills.map((skill, index) => {
                        const Icon = skill.icon;
                        return (
                            <motion.div
                                key={index}
                                variants={item}
                                className=" group relative rounded-2xl w-75 sm:w-70 md:w-80 p-5 sm:p-6 backdrop-blur-xl bg-white/5 border border-white/10 transition-all duration-300   md:hover:-translate-y-2   hover:border-white/30"
                            >
                                {/* Glow layer */}
                                <div
                                    className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-30 transition duration-300
                  bg-linear-to-br ${skill.color} blur-2xl -z-2`}
                                />

                                {/* Icon */}
                                <div
                                     className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center bg-linear-to-br ${skill.color} text-white mb-4  transition-transform duration-300 group-hover:scale-110`}
                                >
                                    <Icon size={22} />
                                </div>

                                {/* Title */}
                                <h3 className="font-semibold text-white gap-4 sm:gap-6">
                                    {skill.title}
                                </h3>

                                {/* Progress */}
                                <div className="flex items-center gap-3">
                                    <div className="relative flex-1 h-2 sm:h-2.5 rounded-full bg-white/10 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.percent}%` }}
                                            transition={{ duration: 0.8, ease: "easeOut" }}
                                            className={`absolute left-0 top-0 h-full bg-linear-to-r ${skill.color}`}
                                        />
                                    </div>
                                    <span className="text-sm text-white/60">
                                        {skill.percent}%
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default forwardRef(Skill);
