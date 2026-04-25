import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* 🔵 Desktop Navbar */}
      <div className="hidden lg:block fixed top-10 left-1/2 -translate-x-1/2 z-50">
        <ul className="flex gap-6 px-6 py-3 rounded-2xl 
        bg-white/10 backdrop-blur-md border border-white/20 
        text-lg font-mono text-white">

          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#project">Projects</a></li>
          <li><a href="#contact">Contact</a></li>

        </ul>
      </div>

      {/* 🟢 Mobile + Tablet Menu Icon */}
      <div className="lg:hidden fixed top-2 left-80 z-50 cursor-pointer">

        {/* Icon Button */}
        <div className="px-3 py-2 rounded-2xl 
        bg-white/10 backdrop-blur-md border border-white/20">

          <button onClick={() => setOpen(!open)} className="text-white cursor-pointer">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Dropdown Menu */}
        {open && (
          <ul className="mt-5 pt-4 flex flex-col items-start gap-3 
          px-3 py-4 rounded-2xl 
          bg-white/10 backdrop-blur-md border border-white/20 
          text-white font-mono min-w-[140px]">

            <li><a href="#home" onClick={()=>setOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={()=>setOpen(false)}>About</a></li>
            <li><a href="#project" onClick={()=>setOpen(false)}>Projects</a></li>
            <li><a href="#contact" onClick={()=>setOpen(false)}>Contact</a></li>

          </ul>
        )}

      </div>
    </>
  );
};

export default Navbar;