import React from "react";
import Advanced from "../assets/websites.mp4";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { y: 50, opacity: 0, scale: 0.9 },
  show: { y: 0, opacity: 1, scale: 1 },
};

const Project = () => {
  const leftProjects = [
    { name: "Portfolio Website", link: "https://taupe-taiyaki-fcadf3.netlify.app/" },
    { name: "Company Portfolio", link: "https://darling-kangaroo-a9b3e3.netlify.app/" },
    { name: "Agriculture", link: "https://funny-peony-0164e6.netlify.app/" },
    { name: "CSS Animations", link: "https://shimmering-phoenix-6f8f14.netlify.app/" },
    
  ];

  const rightProjects = [
    { name: "CSS Animations - 1", link:"https://tranquil-gecko-fb9be4.netlify.app/" },
    { name: "JavaScript-Searching-page", link: "https://rad-babka-efe6ab.netlify.app/"},
    { name: "E-commerce Landing", link: "https://tranquil-gecko-fb9be4.netlify.app/" },
    { name: "AAEC Protfolio", link: "https://rad-babka-efe6ab.netlify.app/" },
  ];

  return (
    <section
      id="project"
      className="relative text-white min-h-screen flex items-center justify-center overflow-hidden px-4"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      >
        <source src={Advanced} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 text-center w-full max-w-5xl">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold font-mono mb-10"
        >
          My Projects
        </motion.h1>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {/* Left */}
          <div className="flex flex-col gap-4 font-mono text-xl">
            {leftProjects.map((project, i) => (
              <motion.a
                key={i}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                variants={item}
                whileHover={{ scale: 1.05, y: -5 }}
                className="project-card block"
              >
                {project.name}
              </motion.a>
            ))}
          </div>

          {/* Right */}
          <div className="flex flex-col gap-4 font-mono text-xl">
            {rightProjects.map((project, i) => (
              <motion.a
                key={i}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                variants={item}
                whileHover={{ scale: 1.05, y: -5 }}
                className="project-card block"
              >
                {project.name}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Project;