"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { profile, socialLinks } from "@/lib/data";
import { SocialIcon } from "./SocialIcons";

export default function HeroSection() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-16 md:pb-0"
    >
      {/* Decorative Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Decorative Shapes */}
      <motion.div
        className="absolute top-32 left-8 md:left-20 w-16 h-16 md:w-24 md:h-24 bg-brutal-yellow brutal-border"
        animate={{ rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-32 right-8 md:right-24 w-12 h-12 md:w-20 md:h-20 bg-brutal-pink brutal-border rounded-full"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-48 right-12 md:right-40 w-8 h-8 md:w-14 md:h-14 bg-brutal-cyan brutal-border"
        animate={{ rotate: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-48 left-12 md:left-40 w-10 h-10 md:w-16 md:h-16 bg-brutal-lime brutal-border"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 brutal-btn bg-brutal-lime text-black px-4 py-2 text-xs md:text-sm font-bold uppercase tracking-wider mb-6 md:mb-8"
            >
              <span className="w-2.5 h-2.5 bg-green-600 rounded-full animate-pulse" />
              {profile.openToWork
                ? "Open to internships & OJT"
                : "Student Developer"}
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight"
            >
              <span className="block dark:text-white">Hi, I&apos;m</span>
              <span className="block text-brutal-pink mt-1 md:mt-2">
                {profile.firstName}
              </span>
              <span className="block text-brutal-cyan mt-1 md:mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                {profile.lastName}
              </span>
              <span className="block text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-600 dark:text-gray-400 mt-3 md:mt-4">
                {profile.role}
              </span>
            </motion.h1>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-4 md:mt-6 text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              A passionate student developer from the Philippines, building web
              applications with modern technologies. Currently studying at STI
              Balagtas and constantly learning, coding, and creating.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-6 md:mt-8 justify-center lg:justify-start"
            >
              <motion.button
                onClick={() => handleScrollTo("projects")}
                className="brutal-btn bg-brutal-yellow text-black px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-bold uppercase tracking-wider"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
              </motion.button>
              <motion.button
                onClick={() => handleScrollTo("contact")}
                className="brutal-btn bg-brutal-white dark:bg-[#1A1A1A] text-black dark:text-white px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-bold uppercase tracking-wider"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-3 mt-6 md:mt-8 justify-center lg:justify-start"
            >
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn bg-background text-foreground p-2.5 md:p-3"
                  whileHover={{
                    scale: 1.15,
                    rotate: 5,
                  }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={link.label}
                >
                  <SocialIcon icon={link.icon} />
                </motion.a>
              ))}
              <motion.a
                href={`mailto:${profile.email}`}
                className="brutal-btn bg-background text-foreground p-2.5 md:p-3"
                whileHover={{
                  scale: 1.15,
                  rotate: 5,
                }}
                whileTap={{ scale: 0.9 }}
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right - Avatar / Profile Image Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
            className="flex justify-center items-center order-first lg:order-none"
          >
            <div className="relative">
              {/* Main avatar frame */}
              {/* Swap the emoji for a photo: <img src="/me.jpg" alt="..." className="w-full h-full object-cover" /> */}
              <div className="w-40 h-40 sm:w-56 sm:h-56 lg:w-72 lg:h-72 xl:w-80 xl:h-80 brutal-card bg-brutal-yellow p-2 lg:p-3 relative">
                <div className="w-full h-full bg-brutal-cyan flex items-center justify-center brutal-border overflow-hidden">
                  <span className="text-[64px] sm:text-[90px] lg:text-[120px] xl:text-[140px] leading-none select-none"
                    role="img"
                    aria-label="Developer avatar">
                    🧑‍💻
                  </span>
                </div>
                {/* Rotating badge */}
                <motion.div
                  className="absolute -top-4 -right-4 bg-brutal-pink text-white brutal-btn px-3 py-1.5 text-xs font-bold uppercase tracking-wider"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  Student
                </motion.div>
                {/* Tech badge */}
                <motion.div
                  className="absolute -bottom-4 -left-4 bg-brutal-lime text-black brutal-btn px-3 py-1.5 text-xs font-bold uppercase tracking-wider"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  React &bull; TS &bull; Node
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <motion.button
          onClick={() => handleScrollTo("about")}
          className="brutal-btn bg-background text-foreground p-3"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Scroll down"
        >
          <ArrowDown className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </section>
  );
}
