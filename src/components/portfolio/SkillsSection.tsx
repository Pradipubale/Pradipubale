import { motion } from "framer-motion";

const skillGroups = [
  {
    category: "Frontend",
    skills: ["React.js", "JavaScript (ES6+)", "HTML5 / CSS3", "Bootstrap", "React Native"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "MVC Architecture", "WebRTC / Socket.io"],
  },
  {
    category: "Databases",
    skills: ["MongoDB (Atlas)", "MySQL", "PostgreSQL"],
  },
  {
    category: "Languages",
    skills: ["JavaScript", "Python", "C++"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS (Basics)", "Cloudinary", "Render"],
  },
  {
    category: "Tools",
    skills: ["Git / GitHub", "Postman", "VS Code"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="px-8 md:px-12 lg:px-24 py-24 md:py-32 border-t border-ghost relative overflow-hidden">
      {/* Background accent */}
      <motion.div
        className="absolute -top-40 -right-40 size-80 rounded-full border border-acid/5"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2
          className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-none mb-16 md:mb-24 max-w-[18ch]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Technical Arsenal &{" "}
          <span className="text-acid">Core Stack</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              className="flex flex-col gap-6 p-6 border border-transparent hover:border-ghost transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ borderColor: "hsl(var(--acid))", y: -5 }}
            >
              <h3 className="text-acid text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                <motion.span
                  className="inline-block w-4 h-px bg-acid"
                  whileInView={{ scaleX: [0, 1] }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 + 0.3 }}
                  style={{ originX: 0 }}
                />
                {group.category}
              </h3>
              <ul className="space-y-3">
                {group.skills.map((skill, j) => (
                  <motion.li
                    key={skill}
                    className="font-display text-base md:text-lg uppercase cursor-default"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + j * 0.05 }}
                    whileHover={{ x: 8, color: "hsl(var(--acid))" }}
                  >
                    {skill}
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

export default SkillsSection;
