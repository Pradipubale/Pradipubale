import { motion } from "framer-motion";

const experiences = [
  {
    role: "Senior Full Stack Developer",
    company: "Tech Innovations Inc.",
    period: "2022 — Present",
    description:
      "Leading development of enterprise-grade applications serving 100K+ users. Architected microservices infrastructure, mentored junior developers, and reduced deployment times by 60%.",
  },
  {
    role: "Full Stack Developer",
    company: "Digital Solutions Agency",
    period: "2020 — 2022",
    description:
      "Built custom web applications for diverse clients including e-commerce, SaaS, and healthcare platforms. Implemented CI/CD pipelines and automated testing strategies.",
  },
  {
    role: "Frontend Developer",
    company: "Creative Web Studio",
    period: "2018 — 2020",
    description:
      "Developed responsive, accessible interfaces for high-traffic websites. Collaborated with designers to translate Figma designs into pixel-perfect, performant code.",
  },
  {
    role: "Junior Developer Intern",
    company: "StartUp Hub",
    period: "2017 — 2018",
    description:
      "Contributed to the development of an MVP for a fintech startup. Gained hands-on experience with agile workflows, version control, and code reviews.",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="px-8 md:px-12 lg:px-24 py-24 md:py-32 bg-stark text-void">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 max-w-7xl mx-auto">
        <div>
          <motion.h2
            className="font-display text-5xl md:text-7xl lg:text-8xl leading-none uppercase tracking-tighter lg:sticky lg:top-24"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Work<br />Experience
          </motion.h2>
        </div>
        <div className="flex flex-col gap-20 md:gap-28">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className="flex flex-col gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline border-b-2 border-void pb-4 gap-2">
                <h4 className="font-display text-xl md:text-2xl lg:text-3xl uppercase">{exp.role}</h4>
                <span className="font-mono text-sm shrink-0">{exp.period}</span>
              </div>
              <p className="text-lg text-void/70">{exp.description}</p>
              <span className="text-sm uppercase tracking-widest font-bold">{exp.company}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
