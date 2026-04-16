import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <footer id="contact" className="px-8 md:px-12 lg:px-24 py-24 md:py-32 border-t border-ghost relative overflow-hidden">
      {/* Animated background text */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[20vw] uppercase text-ghost/20 whitespace-nowrap pointer-events-none select-none"
        animate={{ x: ["-10%", "10%", "-10%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        CONNECT • COLLABORATE • CREATE •
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <motion.h2
              className="font-display text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter leading-none"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {"Let's Build".split("").map((char, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  whileHover={{ scale: 1.3, color: "hsl(var(--acid))" }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
              <br />
              {"Something".split("").map((char, i) => (
                <motion.span
                  key={`s-${i}`}
                  className="inline-block"
                  whileHover={{ scale: 1.3, color: "hsl(var(--acid))" }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {char}
                </motion.span>
              ))}
              <br />
              <span className="text-acid">
                {"Together".split("").map((char, i) => (
                  <motion.span
                    key={`t-${i}`}
                    className="inline-block"
                    whileHover={{ scale: 1.3 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </motion.h2>
            <motion.p
              className="text-smoke text-lg max-w-[50ch]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Currently open to full-time roles, freelance projects, and interesting collaborations.
              Let's connect and create something remarkable.
            </motion.p>
          </div>

          <div className="flex flex-col gap-12">
            <motion.div
              className="flex flex-col gap-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h5 className="text-acid uppercase tracking-widest text-xs font-bold">Contact</h5>
              <ul className="font-display text-xl uppercase leading-tight space-y-3">
                <li>
                  <motion.a
                    href="mailto:pradipubale195@gmail.com"
                    className="hover:text-acid transition-colors text-base"
                    whileHover={{ x: 5 }}
                  >
                    pradipubale195@gmail.com
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    href="tel:+918668528995"
                    className="hover:text-acid transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    +91 86685 28995
                  </motion.a>
                </li>
                <li className="text-smoke">Pune, India</li>
              </ul>
            </motion.div>

            <motion.div
              className="flex flex-col gap-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <h5 className="text-acid uppercase tracking-widest text-xs font-bold">Socials</h5>
              <ul className="font-display text-xl uppercase leading-tight space-y-3">
                <li>
                  <motion.a
                    href="https://github.com/Pradipubale"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-acid transition-colors flex items-center gap-2"
                    whileHover={{ x: 8 }}
                  >
                    GitHub
                    <motion.span className="text-sm" whileHover={{ rotate: -45 }}>→</motion.span>
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    href="https://linkedin.com/in/pradip-ubale-409380255"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-acid transition-colors flex items-center gap-2"
                    whileHover={{ x: 8 }}
                  >
                    LinkedIn
                    <motion.span className="text-sm" whileHover={{ rotate: -45 }}>→</motion.span>
                  </motion.a>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="mt-24 pt-8 border-t border-ghost flex flex-col sm:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-smoke text-sm">&copy; 2026 Pradip Ubale. All rights reserved.</span>
          <motion.span
            className="text-ghost font-display text-4xl md:text-6xl uppercase select-none pointer-events-none"
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            PU
          </motion.span>
        </motion.div>
      </div>
    </footer>
  );
};

export default ContactSection;
