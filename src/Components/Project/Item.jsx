import { FiFolder, FiExternalLink, FiGithub } from "react-icons/fi";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A modern, animated portfolio website built with React, Tailwind CSS, and Framer Motion featuring multiple themes.",
    gradient: "from-cyan-400 to-blue-500",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    links: true,
  },
  {
    title: "Royal-Heaven",
    description:
      "A productivity app with drag-and-drop functionality, categories, and progress tracking features.",
    gradient: "from-yellow-400 to-orange-500",
    tech: ["React", "Framer-Motion", "CSS"],
    links: true,
  },
  {
    title: "E-commerce Landing",
    description:
      "A responsive e-commerce landing page with product showcases, animations, and modern design patterns.",
    gradient: "from-pink-500 to-rose-500",
    tech: ["HTML", "CSS", "JavaScript"],
    links: true,
  },
];

const Item = () => {

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-14 sm:py-16 px-4 sm:px-6 md:px-10">
      <div className="max-w-6xl mx-auto">

        <motion.div className="  flex flex-wrap items-center justify-center  gap-6 sm:gap-8 "
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          initial="hidden"
          whileInView="visible">

          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-[#0f172a] w-90 rounded-2xl overflow-hidden hover:shadow-[0_0_2px_2px_rgba(94,234,212,1)] transition-all duration-300"
            >
              {/* Gradient Header */}
              <div
                className={`h-28 sm:h-32 md:h-36 bg-linear-to-r ${project.gradient} relative`}
              >
                <div className="absolute top-4 left-4 bg-black/30 p-2 rounded-lg">
                  <FiFolder className="text-cyan-400 text-xl" />
                </div>

                {project.links && (
                  <div className="absolute inset-0 flex  opacity-100 sm:opacity-0  items-center justify-center gap-4  group-hover:opacity-100 transition">
                    <button className="p-3 rounded-full bg-black/50 hover:bg-cyan-400 hover:text-black transition">
                      <FiExternalLink />
                    </button>
                    <button className="p-3 rounded-full bg-black/50 hover:bg-cyan-400 hover:text-black transition">
                      <FiGithub />
                    </button>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6">
                <h3 className="text-lg font-semibold group-hover:text-cyan-400 transition-all duratuion-300 text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          initial="hidden"
          whileInView="visible"
          className="flex justify-center  mt-10 sm:mt-12">
          <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black hover:font-semibold transition duration-300">
            View All Projects
            <FiExternalLink />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Item;
