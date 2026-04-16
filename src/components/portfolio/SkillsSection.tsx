import { motion } from "framer-motion";

const skillGroups = [
  {
    category: "Frontend",
    skills: ["React / Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
  },
  {
    category: "Backend",
    skills: ["Node.js / Express", "Python / Django", "PostgreSQL", "MongoDB", "GraphQL"],
  },
  {
    category: "DevOps & Tools",
    skills: ["Docker / Kubernetes", "AWS / GCP", "CI/CD Pipelines", "Git / GitHub", "Linux Administration"],
  },
  {
    category: "Soft Skills",
    skills: ["Team Leadership", "Agile / Scrum", "Technical Writing", "Mentoring", "Problem Solving"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="px-8 md:px-12 lg:px-24 py-24 md:py-32 border-t border-ghost">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-none mb-16 md:mb-24 max-w-[18ch]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Technical Arsenal &{" "}
          <span className="text-acid">Core Competencies</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              className="flex flex-col gap-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h3 className="text-acid text-xs uppercase tracking-widest font-bold">
                {group.category}
              </h3>
              <ul className="space-y-3">
                {group.skills.map((skill) => (
                  <li key={skill} className="font-display text-lg md:text-xl uppercase">
                    {skill}
                  </li>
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
