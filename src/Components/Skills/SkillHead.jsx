import { motion } from "framer-motion";

function SkillHead() {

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
        <div className="w-full  text-white pt-12 px-6 ">
            <motion.div
                className="text-center max-w-3xl mx-auto mb-20"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                // viewport={{ once: true }}
                transition={{ duration: 0.5 }}>

                <motion.p
                    variants={fadeUp}
                    className="text-cyan-400 text-sm tracking-widest mb-2">
                    WHAT I WORK WITH
                </motion.p>
                <motion.h2
                    variants={fadeUp}
                    className="text-4xl md:text-5xl font-bold mb-4">
                    My <span className="text-cyan-400">Skills</span>
                </motion.h2>
                <motion.p
                    variants={fadeUp}
                    className="text-gray-400">
                    Technologies and tools I use to bring ideas to life
                </motion.p>
            </motion.div>

            
        </div>
    )
}

export default SkillHead
