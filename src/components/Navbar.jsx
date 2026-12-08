
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  ArrowUpRight,
  Phone
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50
      transition-all duration-500 ${
        scrolled
          ? "bg-[#171717]/95 backdrop-blur-xl shadow-lg py-3"
          : "bg-[#171717] py-5"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10
      flex items-center justify-between">

        {/* LOGO */}
        <a href="#home" className="group">
          <div className="text-2xl md:text-3xl font-semibold
          tracking-[3px] text-[#C5A46D] heading-font">
              DECOR<span className="text-white">.</span>
          </div>

          <p className="text-[9px] tracking-[3px]
          text-gray-400 mt-1">
            FALSE CEILING & INTERIOR
          </p>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative text-[13px] uppercase
              tracking-wider text-gray-300
              hover:text-[#C5A46D] transition-colors
              duration-300 group"
            >
              {link.name}

              <span className="absolute -bottom-2 left-0
              w-0 h-[1px] bg-[#C5A46D]
              group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </nav>

        {/* CONTACT BUTTON */}
        <div className="hidden lg:block">
          <a
            href="https://wa.me/918285926261  "
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3
            bg-[#C5A46D] text-[#171717]
            px-5 py-3 text-xs font-bold
            tracking-wider uppercase
            hover:bg-white transition-all duration-300"
          >
            Let's Talk
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:hidden bg-[#171717] overflow-hidden"
          >
            <div className="px-6 py-5 flex flex-col gap-5">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => setMenuOpen(false)}
                  className="text-white uppercase text-sm
                  tracking-widest hover:text-[#C5A46D]
                  transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}

              <a
                href="tel:8285926261"
                className="flex items-center gap-2
                text-[#C5A46D] border-t border-white/10 pt-5"
              >
                <Phone size={17} />
                82859 26261
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
