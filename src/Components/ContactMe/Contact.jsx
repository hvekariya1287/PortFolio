import { motion } from "framer-motion";
import Form from "./Form";
import { forwardRef } from "react";

function Contact(props, ref) {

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
        <div className="w-full text-white pt-16 sm:pt-20 px-4 sm:px-6 md:px-10 " ref={ref}>
            <motion.div
                className="text-center max-w-3xl mx-auto mb-8 sm:mb-10"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false , amount: 0.3}}
                transition={{ duration: 0.5 }}>

                <motion.p
                    variants={fadeUp}
                    className="text-cyan-400 text-xs sm:text-sm tracking-widest mb-2">
                    GET IN TOUCH
                </motion.p>
                <motion.h2
                    variants={fadeUp}
                    className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                    Let's <span className="text-cyan-400">Connect</span>
                </motion.h2>
                <motion.p
                    variants={fadeUp}
                    className="text-gray-400 text-sm sm:text-base">
                    Have a project in mind or just want to chat? I'd love to hear from you!
                </motion.p>
            </motion.div>

            <Form />
        </div>
    )
}

export default forwardRef(Contact)
