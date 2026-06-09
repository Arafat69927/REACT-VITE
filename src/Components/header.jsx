import Arafat from "../assets/arafat2.png";
import Icon from "../assets/online status icon.png";
import Bounce from "../assets/arrow-removebg-preview.png";
import Image from "../assets/home page pic.png";
import { motion } from "framer-motion";
import Resume from "../assets/new_resume_page1.png";

const Header = () => {
  return (
    <motion.section
      id="home"
      className="relative text-amber-500 min-h-screen overflow-hidden bg-cover bg-center "
      style={{ backgroundImage: `url(${Image})` }}
      initial={{ scale: 1.1 }}
      animate={{ scale: 1 }}
      transition={{ duration: 2 }}
    >
      {/* 🌑 Gradient Overlay (better than flat black) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 backdrop-blur-[2px]" />

      {/*  Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">

        {/* Navbar */}
        <header className="absolute top-0 left-0 w-full px-6 py-4 flex justify-between items-center backdrop-blur-md bg-white/5 border-b border-white/10">

          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-lg sm:text-2xl font-bold font-mono tracking-wide"
          >
            Yeasin Arafat
          </motion.h1>

        

        </header>

        {/*  Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 60 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          className="w-full max-w-xs sm:max-w-sm md:max-w-md 
          bg-white/10 backdrop-blur-xl border border-white/20 
          rounded-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] 
          p-6 text-center"
        >

          {/* 🧑 Profile Image */}
  <motion.span
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-xs sm:text-sm"
          >
            <span className="relative flex h-.5 w-1">
              <span className="animate-ping absolute inline-flex h-1 w-1 rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1 w-1 bg-green-500"></span>
            </span>
            Active
          </motion.span>




          <motion.img
            src={Arafat}
            alt="Profile"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-full 
            object-cover mx-auto mb-4 border-2 border-white/40 shadow-lg"
          />

          <h2 className="text-xl sm:text-2xl font-bold font-mono">
            Yeasin Arafat
          </h2>

          <p className="text-sm sm:text-base mt-2 mb-5 text-gray-200 font-mono leading-relaxed">
            I craft modern, responsive and animated UI using React & Tailwind.
          </p>

          <a href={Resume} download target="_blank" rel="noopener noreferrer"><motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 text-sm sm:text-base 
            rounded-xl bg-white/10 border border-white/30 
            hover:bg-white/20 transition-all duration-300 shadow-md cursor-pointer"
            
          >
            View Resume
          </motion.button></a>
        </motion.div>

        {/* ⬇ Scroll Indicator */}
        <motion.img
          src={Bounce}
          alt="Scroll Down"
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-7 h-7 sm:w-8 sm:h-8 mt-8 opacity-5.5"
        />

      </div>
    </motion.section>
  );
};

export default Header;