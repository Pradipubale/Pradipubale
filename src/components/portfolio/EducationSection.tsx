import { motion } from "framer-motion";

const education = [
  {
    degree: "Master of Science in Computer Science",
    school: "Stanford University",
    period: "2016 — 2018",
    details: "Specialized in Distributed Systems and Machine Learning. Thesis on real-time data processing architectures. GPA: 3.9/4.0",
  },
  {
    degree: "Bachelor of Technology in Information Technology",
    school: "Indian Institute of Technology",
    period: "2012 — 2016",
    details: "Dean's List all semesters. Led the university's coding club and organized annual hackathons with 500+ participants.",
  },
];

const certifications = [
  "AWS Solutions Architect — Professional",
  "Google Cloud Professional Developer",
  "MongoDB Certified Developer",
  "Certified Kubernetes Administrator",
];

const EducationSection = () => {
  return (
    <section id="education" className="px-8 md:px-12 lg:px-24 py-24 md:py-32 border-t border-ghost">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="font-display text-4xl md:text-5xl uppercase tracking-tighter mb-16 md:mb-20"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          Education & Certifications
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Education */}
          <div className="flex flex-col gap-12">
            <h3 className="text-acid text-xs uppercase tracking-widest font-bold">Academic Background</h3>
            {education.map((edu, i) => (
              <motion.div
                key={i}
                className="flex flex-col gap-3 border-l-2 border-ghost pl-6 hover:border-acid transition-colors"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <span className="font-mono text-sm text-smoke">{edu.period}</span>
                <h4 className="font-display text-xl md:text-2xl uppercase">{edu.degree}</h4>
                <span className="text-acid text-sm font-semibold">{edu.school}</span>
                <p className="text-smoke text-base">{edu.details}</p>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <div className="flex flex-col gap-8">
            <h3 className="text-acid text-xs uppercase tracking-widest font-bold">Certifications</h3>
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-4 py-4 border-b border-ghost"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="size-3 bg-acid shrink-0" />
                <span className="font-display text-lg uppercase">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
