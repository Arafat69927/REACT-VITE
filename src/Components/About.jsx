import Animation from "../assets/animation background.mp4";
import { FaGithub, FaInstagram } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { y: 40, opacity: 0, filter: "blur(10px)" },
  show: { y: 0, opacity: 1, filter: "blur(0px)" },
};

const About = () => {
  return (
    <section id="about" className="relative text-white">

      {/* 🎥 Background */}
      <div className="relative h-[120vh] overflow-hidden">

        <video
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={Animation} type="video/mp4" />
        </video>

        {/* 🌑 Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* ✨ Floating Glow */}
        <div className="absolute w-72 h-72 bg-purple-500/30 blur-3xl rounded-full top-20 left-10 animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-blue-500/30 blur-3xl rounded-full bottom-10 right-10 animate-pulse"></div>

        {/* Content */}
        <div className="relative flex items-center justify-center h-full px-4">

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center gap-10"
          >

            {/* 🟦 Card */}
            <motion.aside
              variants={item}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="w-full max-w-md bg-black/40 backdrop-blur-md 
              border border-white/20 rounded-2xl p-6 font-mono shadow-2xl"
            >
              {/* Name */}
              <motion.h2
                variants={item}
                className="text-3xl font-bold mb-3"
              >
                Yeasin Arafat
              </motion.h2>

              {/* Description */}
              <motion.p
                variants={item}
                className="text-sm text-gray-200 leading-relaxed"
              >
                I am a passionate frontend developer focused on creating modern,
                responsive and interactive web experiences using React and Tailwind.
              </motion.p>

              {/* Social */}
              <motion.div
                variants={item}
                className="flex gap-5 mt-6 text-2xl"
              >
                <motion.a
                  whileHover={{ y: -5, scale: 1.2 }}
                  href="#"
                >
                  <a href="https://github.com/Arafat69927"><FaGithub /></a>
                </motion.a>

                <motion.a
                  whileHover={{ y: -5, scale: 1.2 }}
                  href="#"
                >
                  <a href="https://www.linkedin.com/in/yeasin-arafat-b16924273/"><IoLogoLinkedin /></a>
                </motion.a>

                <motion.a
                  whileHover={{ y: -5, scale: 1.2 }}
                  href="#"
                >
                  <a href="https://www.instagram.com/arafat6306/?hl=en"><FaInstagram /></a>
                </motion.a>
              </motion.div>
            </motion.aside>

            {/* 🟥 Side Text */}
            <motion.div
              variants={item}
              className="text-center md:text-left max-w-sm"
            >
              <h3 className="text-2xl font-semibold font-mono">
                Frontend Developer 
              </h3>

              <p className="text-gray-300 mt-2">
                I build clean UI, smooth UX, and modern web apps.
              </p>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;