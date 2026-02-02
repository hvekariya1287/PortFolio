import { FaLaptopCode } from "react-icons/fa";
import { motion } from "framer-motion";

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

function Badge() {
  return (
    <div>
      {/* Badge */}
      <motion.div
        viewport={{ once: false }}
        className="inline-flex items-center gap-2 px-4 py-1 mb-6 rounded-full border border-cyan-400/40 text-cyan-400 text-sm justify-center mx-auto"
        variants={itemVariants}
      >
        <motion.span
          animate={{ rotate: [0, 20, 0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        >
          <FaLaptopCode className="text-cyan-400" />
        </motion.span>
        Welcome to My Portfolio
      </motion.div>
    </div>
  )
}

export default Badge
