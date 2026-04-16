import { motion, useMotionValue, useTransform } from "framer-motion";
import { useState } from "react";

const experiences = [
  {
    role: "Software Developer Intern",
    company: "Fivopay, Pune",
     techStack: "React.js, Node.js, Express.js, MongoDB, PostgreSQL",
    points: [
      "Worked on production-level web and mobile applications for order, delivery, and inventory management.",
      "Built responsive frontend interfaces using React.js for seamless cross-device experience.",
      "Developed scalable backend APIs using Node.js and Express.js.",
      "Implemented real-time features and optimized database queries for performance.",
      "Contributed to a live product used in real-world business operations.",
    ],
  },
];

const ExperienceCard = ({ exp, i }: { exp: typeof experiences[0], i: number }) => {
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      className="group relative flex flex-col gap-5 p-8 -mx-8 border border-transparent rounded bg-transparent transition-colors hover:bg-white/[0.02]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.15, duration: 0.7 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
    >
      {/* Vercel-style Interactive Spotlight Overlay */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 rounded z-0"
        style={{
          background: useTransform(
            () => `radial-gradient(500px circle at ${x.get()}px ${y.get()}px, hsl(var(--acid) / 0.06), transparent 40%)`
          ),
        }}
      />
      {/* Bottom glowing border mask */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 rounded z-0"
        style={{
          borderBottom: "1px solid hsl(var(--acid) / 0.3)",
          WebkitMaskImage: useTransform(
             () => `radial-gradient(200px circle at ${x.get()}px ${y.get()}px, black, transparent 100%)`
          )
        }}
      />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline border-b-2 border-ghost/50 pb-4 gap-2 relative z-10">
        <motion.h4
          className="font-display text-xl md:text-2xl lg:text-3xl uppercase text-stark"
          whileHover={{ x: 10, color: "hsl(var(--acid))" }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {exp.role}
        </motion.h4>
        <span className="font-mono text-sm shrink-0 text-acid">{}</span>
      </div>
      <span className="text-sm uppercase tracking-widest font-bold text-smoke relative z-10">{exp.company}</span>
      <motion.div
        className="text-xs uppercase tracking-wider text-smoke px-3 py-1.5 border border-ghost/50 w-fit relative z-10 bg-void/50"
        whileHover={{ borderColor: "hsl(var(--acid))", color: "hsl(var(--acid))" }}
      >
        {exp.techStack}
      </motion.div>
      <ul className="space-y-3 mt-2 relative z-10">
        {exp.points.map((point, j) => (
          <motion.li
            key={j}
            className="flex items-start gap-3 text-smoke group-hover:text-stark transition-colors duration-300"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + j * 0.1 }}
          >
            <motion.span
              className="size-1.5 bg-acid mt-2 shrink-0 opacity-50 group-hover:opacity-100 transition-opacity"
              whileInView={{ scale: [0, 1.5, 1] }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + j * 0.1 }}
            />
            <span className="text-base">{point}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

const ExperienceSection = () => {
  return (
    <section id="experience" className="px-8 md:px-12 lg:px-24 py-24 md:py-32 border-t border-ghost bg-transparent backdrop-blur-[2px] text-foreground">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 max-w-7xl mx-auto">
        <div>
          <motion.h2
            className="font-display text-5xl md:text-7xl lg:text-8xl leading-none uppercase tracking-tighter lg:sticky lg:top-24"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Work<br />
            <motion.span
              className="text-acid"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
            Experience
            </motion.span>
          </motion.h2>
        </div>
        <div className="flex flex-col gap-8 md:gap-16">
          {experiences.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
