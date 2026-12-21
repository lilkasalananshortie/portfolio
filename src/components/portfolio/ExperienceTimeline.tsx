"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award } from "lucide-react";
import { experiences, certifications } from "@/lib/data";

export default function ExperienceTimeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-20 md:py-28 relative" ref={ref}>
      {/* Decorative */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #000 0, #000 1px, transparent 1px, transparent 100px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight dark:text-white">
            My{" "}
            <span className="inline-block bg-brutal-lime text-black px-3 py-1 brutal-border transform rotate-1">
              Journey
            </span>
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            My education and the certifications I&apos;ve earned along the
            way.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Line */}
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: "100%" } : {}}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-black dark:bg-white -translate-x-1/2"
          />

          {experiences.map((exp, i) => {
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.2, duration: 0.5 }}
                className={`relative mb-8 md:mb-12 pl-14 md:pl-0 ${
                  isLeft
                    ? "md:pr-[calc(50%+2rem)] md:text-right"
                    : "md:pl-[calc(50%+2rem)]"
                }`}
              >
                {/* Timeline Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.2 }}
                  className="absolute left-4 md:left-1/2 top-6 w-5 h-5 brutal-border -translate-x-1/2 z-10"
                  style={{ backgroundColor: exp.color }}
                />

                {/* Card */}
                <div className="brutal-card bg-background p-4 md:p-6">
                  {/* Period Badge */}
                  <div className="inline-block mb-2">
                    <span
                      className="brutal-btn text-black px-3 py-1 text-xs font-bold uppercase tracking-wider"
                      style={{ backgroundColor: exp.color }}
                    >
                      {exp.period}
                    </span>
                  </div>

                  {/* Role */}
                  <h3 className="text-lg md:text-xl font-black uppercase dark:text-white flex items-center gap-2 md:justify-start justify-start">
                    <GraduationCap className="w-5 h-5 shrink-0 hidden md:inline-flex" />
                    {exp.role}
                  </h3>

                  {/* Company */}
                  <p className="text-sm md:text-base font-bold text-gray-500 dark:text-gray-400 mt-1">
                    {exp.company}
                  </p>

                  {/* Description */}
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Tech Used */}
                  <div className="flex flex-wrap gap-1.5 mt-3 md:justify-start justify-start">
                    {exp.techUsed.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-bold px-2 py-0.5 brutal-border bg-gray-100 dark:bg-gray-800 dark:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="max-w-5xl mx-auto mt-16 md:mt-20"
        >
          <h3 className="text-2xl md:text-3xl font-black uppercase text-center mb-8 dark:text-white">
            <span className="inline-block bg-brutal-cyan text-black px-3 py-1 brutal-border -rotate-1">
              Certifications
            </span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.issuer + cert.name}
                className="brutal-card bg-background p-4 flex items-center gap-3"
              >
                <div
                  className="brutal-btn p-2 text-black shrink-0"
                  style={{ backgroundColor: cert.color }}
                >
                  <Award className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {cert.issuer}
                  </p>
                  <p className="font-black leading-tight dark:text-white">
                    {cert.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
