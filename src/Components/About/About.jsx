import {
    FaHeart,
    FaBullseye,
    FaCode,
    FaGraduationCap,
    FaBookOpen,
} from "react-icons/fa";
import { motion } from "framer-motion";
import InfoCard from "./InfoCard";
import TimelineItem from "./TimelineItem";
import { forwardRef } from "react";

function About(props, ref) {

    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
    };

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.30,
            },
        },
    };


    return (
        <section
            ref={ref}
            className=" w-full  text-white py-16 sm:py-20 px-4 sm:px-7 md:px-10 "
        >
            {/* Header */}
            <motion.div
                className=" text-center max-w-xl sm:max-w-2xl md:max-w-3xl mx-auto mb-14 sm:mb-20"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false , amount: 0.3 }}
                transition={{ duration: 0.5 }}>

                <motion.p
                    variants={fadeUp}
                    className="text-cyan-400 text-sm tracking-widest mb-2">
                    GET TO KNOW ME
                </motion.p>
                <motion.h2
                    variants={fadeUp}
                    className="text-3xl md:text-5xl sm:text-4xl font-bold mb-4">
                    About <span className="text-cyan-400">Me</span>
                </motion.h2>
                <motion.p
                    variants={fadeUp}
                    className="text-gray-400">
                    A passionate developer who loves turning ideas into beautiful,
                    interactive digital experiences.
                </motion.p>
            </motion.div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-14 relative">

                {/* Left Cards */}
                <div className="space-y-10">
                    <InfoCard
                        icon={<FaHeart />}
                        iconBg="bg-cyan-400"
                        title="My Passion"
                        text="I am especially interested in creating visually attractive, smooth,
            and interactive websites that provide a great user experience.
            Beyond web development, I have a strong curiosity about data
            science and how data can generate meaningful insights."
                    />

                    <InfoCard
                        icon={<FaBullseye />}
                        iconBg="bg-pink-500"
                        title="My Goal"
                        text="To become a skilled full-stack developer who can create impactful
            digital solutions while continuously learning and evolving. I
            believe in learning by building, experimenting, and improving step
            by step."
                    />
                </div>

                {/* Timeline */}
                <div className="relative pl-20 sm:pl-16 md:pl-20">
                    {/* Vertical Line */}
                    <div className="absolute left-2 sm:left-3 md:left-4 top-0 h-full w-0.5 bg-linear-to-b from-cyan-400 via-purple-500 to-cyan-400" />

                    <TimelineItem
                        icon={<FaCode />}
                        color="text-cyan-400"
                        label="Present"
                        title="Full Stack Development Training"
                        subtitle="Sunrise Institute"
                        desc="Learning advanced frontend and backend development concepts with hands-on projects."
                    />

                    <TimelineItem
                        icon={<FaGraduationCap />}
                        color="text-purple-400"
                        label="2022 - Present"
                        title="BSc. Information Technology"
                        subtitle="Gyan Manjari Innovative University"
                        desc="Pursuing Bachelor's degree with focus on web technologies and software development."
                    />

                    <TimelineItem
                        icon={<FaBookOpen />}
                        color="text-cyan-400"
                        label="Ongoing"
                        title="Self-Learning Journey"
                        subtitle="Personal Development"
                        desc="Continuously exploring React.js, modern CSS, animations, and data science fundamentals."
                    />
                </div>
            </div>
        </section>
    );
};

export default forwardRef(About);
