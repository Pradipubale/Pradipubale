import { motion } from "framer-motion";

const education = [
  {
    degree: "B.E. in Artificial Intelligence & Data Science",
    school: "Dr. D.Y. Patil Institute of Technology, Pune",
    period: "2022 — 2026",
    details: "CGPA: 7.80",
  },
];
const certifications = [
  "MERN Stack Development — Apna College (2024)",
  "Hackerrank Python Certified",
  "The Fundamentals of ChatGPT (AI Tools & Prompting)"
];
const research = {
  title: "Image Captioning using Deep Learning",
  year: "2026",
  points: [
    "Published research on image captioning using CNN-LSTM architecture.",
    "Generated meaningful captions from visual data using deep learning.",
    "Improved contextual understanding and caption accuracy.",
  ],
};

const achievements = [
  "Recognized by the College Club for Excellent Management and outstanding leadership in event coordination",
  "Event Coordinator – Team DevKraft",
  "Participated in Hackathons (DIT Hackathon).",
  "Secured 2nd Runner-Up position in DIT Hackathon for developing an innovative project under time constraints."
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
          Education & More
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Education */}
          <div className="flex flex-col gap-8">
            <h3 className="text-acid text-xs uppercase tracking-widest font-bold flex items-center gap-3">
              <motion.span
                className="inline-block size-2 bg-acid"
                animate={{ rotate: [0, 180, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              Academic Background
            </h3>
            {education.map((edu, i) => (
              <motion.div
                key={i}
                className="flex flex-col gap-3 border-l-2 border-ghost pl-6 hover:border-acid transition-colors"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ x: 5 }}
              >
                <span className="font-mono text-sm text-smoke">{edu.period}</span>
                <h4 className="font-display text-lg md:text-xl uppercase leading-tight">{edu.degree}</h4>
                <span className="text-acid text-sm font-semibold">{edu.school}</span>
                <motion.span
                  className="text-smoke text-base font-display text-2xl"
                  whileInView={{ scale: [0.8, 1.1, 1] }}
                  viewport={{ once: true }}
                >
                  {edu.details}
                </motion.span>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <div className="flex flex-col gap-8">
            <h3 className="text-acid text-xs uppercase tracking-widest font-bold flex items-center gap-3">
              <motion.span
                className="inline-block size-2 bg-acid"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Certifications
            </h3>
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-4 py-4 border-b border-ghost"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 8, borderColor: "hsl(var(--acid))" }}
              >
                <motion.div
                  className="size-3 bg-acid shrink-0"
                  whileHover={{ rotate: 45, scale: 1.3 }}
                />
                <span className="font-display text-base uppercase">{cert}</span>
              </motion.div>
            ))}
          </div>

          {/* Research */}
          <div className="flex flex-col gap-8">
            <h3 className="text-acid text-xs uppercase tracking-widest font-bold flex items-center gap-3">
              <motion.span
                className="inline-block size-2 bg-acid rounded-full"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              Research Publication
            </h3>
            <motion.div
              className="flex flex-col gap-4 p-6 border border-ghost hover:border-acid transition-colors h-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex justify-between items-start">
                <h4 className="font-display text-lg uppercase leading-tight">{research.title}</h4>
                <span className="font-mono text-sm text-smoke shrink-0 ml-4">{research.year}</span>
              </div>
              <ul className="space-y-2">
                {research.points.map((point, i) => (
                  <motion.li
                    key={i}
                    className="text-smoke text-sm flex items-start gap-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    <span className="text-acid mt-1">▸</span>
                    {point}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Achievements */}
          <div className="flex flex-col gap-8">
            <h3 className="text-acid text-xs uppercase tracking-widest font-bold flex items-center gap-3">
              <motion.span
                className="inline-block size-2 bg-acid"
                style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Achievements & Leadership
            </h3>
            <motion.div
              className="flex flex-col gap-4 p-6 border border-ghost hover:border-acid transition-colors h-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <ul className="space-y-4">
                {achievements.map((achievement, i) => (
                  <motion.li
                    key={i}
                    className="text-smoke text-sm flex items-start gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    <span className="text-acid mt-1 text-xs">✦</span>
                    <span className="leading-relaxed">{achievement}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
