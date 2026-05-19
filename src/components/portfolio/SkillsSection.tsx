"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skillCategories } from "@/lib/data";

function SkillBar({ level }: { level: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`h-2 w-5 brutal-border ${
            i < level ? "bg-brutal-yellow" : "bg-gray-200 dark:bg-gray-700"
          }`}
        />
      ))}
    </div>
  );
}

function MarqueeRow({
  items,
  direction = "left",
  speed = 30,
}: {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
}) {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden py-2">
      <motion.div
        className="flex gap-3 whitespace-nowrap"
        animate={{
          x: direction === "left" ? [0, "-50%"] : ["-50%", 0],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="brutal-btn bg-brutal-yellow text-black px-4 py-2 text-sm font-bold inline-flex items-center gap-2 shrink-0"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const marqueeTechs = [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Python",
    "PostgreSQL",
    "Docker",
    "AWS",
    "GraphQL",
    "Prisma",
    "Redis",
    "Figma",
    "Git",
    "Framer Motion",
  ];

  return (
    <section id="skills" className="py-20 md:py-28 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight dark:text-white">
            My{" "}
            <span className="inline-block bg-brutal-cyan text-black px-3 py-1 brutal-border transform -rotate-1">
              Skills
            </span>
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            Technologies and tools I work with on a daily basis to build modern,
            scalable applications.
          </p>
        </motion.div>

        {/* Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="mb-12 md:mb-16 space-y-2"
        >
          <MarqueeRow items={marqueeTechs} direction="left" speed={35} />
          <MarqueeRow
            items={[...marqueeTechs].reverse()}
            direction="right"
            speed={40}
          />
        </motion.div>

        {/* Skill Categories */}
        <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="brutal-card bg-background p-5 md:p-7"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4 md:mb-5">
                <div
                  className="w-4 h-4 brutal-border"
                  style={{ backgroundColor: category.color }}
                />
                <h3 className="text-xl md:text-2xl font-black uppercase dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {category.skills.map((skill, j) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 + j * 0.05 }}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-lg shrink-0">{skill.icon}</span>
                      <span className="text-sm md:text-base font-bold truncate dark:text-white">
                        {skill.name}
                      </span>
                    </div>
                    <SkillBar level={skill.level} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
