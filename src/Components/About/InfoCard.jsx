import { motion } from "framer-motion";

const InfoCard = ({ icon, iconBg, title, text }) => {

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      // viewport={{ once: true }}
      transition={{ duration: 0.5}}
      whileHover={{
        x: -6,
        boxShadow: "0 0 2px 2px oklch(86.5% 0.127 207.078)",
      }}
      className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6  flex"
    >
      <div
        className={`w-37.5 h-12 mr-5 flex items-center justify-center rounded-xl text-black mb-4 ${iconBg}`}
      >
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{text}</p>
      </div>
    </motion.div>
  );
};

export default InfoCard
