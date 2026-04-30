import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop Navbar */}
      <div className="hidden lg:block fixed top-10 left-1/2 -translate-x-1/2 z-50">
        <ul className="flex gap-6 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#project">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>

      {/* Mobile Navbar */}
      <div className="lg:hidden fixed top-0 left-0 w-full z-50">

        {/* Top Navbar */}
        <div className="flex justify-between items-center px-5 py-4 transperant border-b border-white/10">

          {/* Name / Logo */}
          <h1 className="text-white text-lg font-bold tracking-wide">
           
          </h1>

          {/* Menu Icon */}
          <button
            onClick={() => setOpen(!open)}
            className="text-white cursor-pointer"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full bg-black border-b border-white/10"
            >
              <ul className="flex flex-col text-center text-white py-4 gap-4">
                <li><a href="#home" onClick={() => setOpen(false)}>Home</a></li>
                <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
                <li><a href="#project" onClick={() => setOpen(false)}>Projects</a></li>
                <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </>
  );
};

export default Navbar;