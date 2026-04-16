import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-background/90 backdrop-blur-lg" : "bg-transparent"}`}>
      {/* Progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-px bg-acid"
        style={{ width: progressWidth }}
      />

      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
        <motion.a
          href="#"
          className="font-display text-lg uppercase tracking-tight font-bold"
          whileHover={{ scale: 1.05 }}
        >
          Pradip<span className="text-acid">.</span>
        </motion.a>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              className="text-xs uppercase tracking-widest text-smoke hover:text-acid transition-colors relative"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -2 }}
            >
              {link.label}
            </motion.a>
          ))}
          <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/10">
            <motion.a
              href="https://drive.google.com/file/d/1NrqI3qxFoXBls7pIa15408i7iqn2IseK/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] items-center gap-2 flex font-black uppercase tracking-[0.2em] text-void bg-acid px-4 py-2 hover:bg-stark transition-colors"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.1 }}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Resume
            </motion.a>
            <motion.a
              href="https://drive.google.com/file/d/1NrqI3qxFoXBls7pIa15408i7iqn2IseK/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] items-center gap-2 flex font-black uppercase tracking-[0.2em] text-acid border border-acid/30 px-4 py-2 hover:bg-acid hover:text-void transition-colors"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.1 + 0.1 }}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              DL
            </motion.a>
          </div>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <motion.span
            className="w-6 h-0.5 bg-foreground block"
            animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }}
          />
          <motion.span
            className="w-6 h-0.5 bg-foreground block"
            animate={{ opacity: open ? 0 : 1 }}
          />
          <motion.span
            className="w-6 h-0.5 bg-foreground block"
            animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-ghost"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <div className="flex flex-col px-8 py-6 gap-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-widest text-smoke hover:text-acid transition-colors"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex gap-4 pt-4 border-t border-ghost mt-2">
                <motion.a
                  href="https://drive.google.com/file/d/1NrqI3qxFoXBls7pIa15408i7iqn2IseK/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-widest text-void bg-acid px-4 py-3 font-bold text-center flex-1"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                >
                  View Resume
                </motion.a>
                <motion.a
                  href="https://drive.google.com/file/d/1NrqI3qxFoXBls7pIa15408i7iqn2IseK/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-widest text-acid border border-acid/50 px-4 py-3 font-bold text-center flex-1"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: navLinks.length * 0.05 + 0.05 }}
                >
                  Download
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
