import { motion } from "framer-motion";
import Item from './Item'
import { forwardRef } from "react";

function Project(props,ref) {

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
        <div className="w-full  text-white pt-20 px-6 " ref={ref}>
            <motion.div
                className="text-center max-w-3xl mx-auto mb-10"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false , amount: 0.3 }}
                transition={{ duration: 0.5 }}>

                <motion.p
                    variants={fadeUp}
                    className="text-cyan-400 text-sm tracking-widest mb-2">
                    MY WORK
                </motion.p>
                <motion.h2
                    variants={fadeUp}
                    className="text-4xl md:text-5xl font-bold mb-4">
                    Featured <span className="text-cyan-400">Projects</span>
                </motion.h2>
                <motion.p
                    variants={fadeUp}
                    className="text-gray-400">
                    A selection of projects I've built while learning and growing as a developer
                </motion.p>
            </motion.div>

            <Item/>
        </div>
    )
}

export default forwardRef(Project)
