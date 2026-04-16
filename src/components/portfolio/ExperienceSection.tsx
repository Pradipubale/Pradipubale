import { motion } from "framer-motion";

const experiences = [
  {
    role: "Software Developer Intern",
    company: "Fivopay, Pune",
    period: "2026",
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

const ExperienceSection = () => {
  return (
    <section id="experience" className="px-8 md:px-12 lg:px-24 py-24 md:py-32 bg-stark text-void">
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
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Experience
            </motion.span>
          </motion.h2>
        </div>
        <div className="flex flex-col gap-20 md:gap-28">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className="flex flex-col gap-5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline border-b-2 border-void pb-4 gap-2">
                <motion.h4
                  className="font-display text-xl md:text-2xl lg:text-3xl uppercase"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {exp.role}
                </motion.h4>
                <span className="font-mono text-sm shrink-0">{exp.period}</span>
              </div>
              <span className="text-sm uppercase tracking-widest font-bold">{exp.company}</span>
              <motion.div
                className="text-xs uppercase tracking-wider text-void/50 px-3 py-1.5 border border-void/20 w-fit"
                whileHover={{ borderColor: "rgba(0,0,0,0.5)" }}
              >
                {exp.techStack}
              </motion.div>
              <ul className="space-y-3 mt-2">
                {exp.points.map((point, j) => (
                  <motion.li
                    key={j}
                    className="flex items-start gap-3 text-void/70"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + j * 0.1 }}
                  >
                    <motion.span
                      className="size-1.5 bg-void mt-2 shrink-0"
                      whileInView={{ scale: [0, 1.5, 1] }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + j * 0.1 }}
                    />
                    <span className="text-base">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
