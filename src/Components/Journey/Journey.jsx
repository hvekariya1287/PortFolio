import { motion } from "framer-motion";
import JourneyContent from "./JourneyContent";
import { forwardRef } from "react";

function Journey(props,ref) {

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
        <div className="w-full  text-white  pt-16 sm:pt-20 px-4 sm:px-6 " ref={ref}>
            <motion.div
                className="text-center max-w-3xl mx-auto mb-8 sm:mb-10"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                // viewport={{ once: true }}
                transition={{ duration: 0.5 }}>

                <motion.p
                    variants={fadeUp}
                    className="text-cyan-400 text-sm tracking-widest mb-2">
                    MY PATH
                </motion.p>
                <motion.h2
                    variants={fadeUp}
                    className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                    Learning <span className="text-cyan-400">Journey</span>
                </motion.h2>
                <motion.p
                    variants={fadeUp}
                    className="text-gray-400">
                    Key milestones and achievements in my development journey
                </motion.p>
            </motion.div>

            <JourneyContent/>

        </div>
    )
}

export default forwardRef(Journey)
