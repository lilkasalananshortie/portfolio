"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Server, GraduationCap } from "lucide-react";

const stats = [
  { label: "Projects Built", value: "10+", color: "bg-brutal-yellow" },
  { label: "Technologies", value: "15+", color: "bg-brutal-pink" },
  { label: "Currently Learning", value: "∞", color: "bg-brutal-cyan" },
  { label: "Cups of Coffee", value: "999+", color: "bg-brutal-lime" },
];

const highlights = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "Clean Code",
    description:
      "I believe in writing clean, readable, and maintainable code. Following best practices and proper structure is something I always strive for in every project I build, no matter the size or complexity.",
    color: "bg-brutal-yellow text-black",
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "UI/UX Enthusiast",
    description:
      "I enjoy creating interfaces that look great and feel intuitive. Designing with the user in mind is a priority — from color choices to spacing and typography, every detail counts in making a memorable experience.",
    color: "bg-brutal-pink text-white",
  },
  {
    icon: <Server className="w-6 h-6" />,
    title: "Full-Stack Curious",
    description:
      "From frontend layouts to backend logic and database design, I love understanding the full picture. Working with multiple languages like JavaScript, Python, Java, and C# keeps things exciting and challenging.",
    color: "bg-brutal-cyan text-black",
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: "Always Learning",
    description:
      "As a student at STI Balagtas, I embrace every opportunity to grow. Whether it is a new framework, a new programming language, or a new concept — I am always eager to expand my knowledge and push my limits.",
    color: "bg-brutal-lime text-black",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 md:py-28 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight dark:text-white">
            About{" "}
            <span className="inline-block bg-brutal-yellow text-black px-3 py-1 brutal-border transform -rotate-1">
              Me
            </span>
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            A student developer from the Philippines with a passion for building
            things that live on the internet. I specialize in creating
            exceptional digital experiences that are fast, accessible, and
            visually bold.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 mb-12 md:mb-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="brutal-card bg-background text-center p-4 md:p-6"
            >
              <div
                className={`inline-block ${stat.color} brutal-border px-3 py-1 text-2xl md:text-4xl font-black mb-2`}
              >
                {stat.value}
              </div>
              <p className="text-xs md:text-sm font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Highlight Cards */}
        <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="brutal-card bg-background p-5 md:p-7"
            >
              <div
                className={`inline-flex items-center justify-center ${item.color} brutal-btn w-12 h-12 mb-3 md:mb-4`}
              >
                {item.icon}
              </div>
              <h3 className="text-lg md:text-xl font-black uppercase dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
