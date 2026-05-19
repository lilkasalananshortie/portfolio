"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { socialLinks } from "@/lib/data";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 11-2.882 0 1.441 1.441 0 012.882 0z" />
    </svg>
  );
}

const iconMap: Record<string, React.ReactNode> = {
  facebook: <FacebookIcon className="w-5 h-5" />,
  instagram: <InstagramIcon className="w-5 h-5" />,
};

export { FacebookIcon, InstagramIcon };

export default function HeroSection() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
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
              Student Developer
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
                Mhaku Jose
              </span>
              <span className="block text-brutal-cyan mt-1 md:mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Manaliil
              </span>
              <span className="block text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-600 dark:text-gray-400 mt-3 md:mt-4">
                Aspiring Full-Stack Developer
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
                  {iconMap[link.icon]}
                </motion.a>
              ))}
              <motion.a
                href="mailto:mhakujosemanalili@gmail.com"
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
            className="hidden lg:flex justify-center items-center"
          >
            <div className="relative">
              {/* Main avatar frame */}
              <div className="w-72 h-72 xl:w-80 xl:h-80 brutal-card bg-brutal-yellow p-3 relative">
                <div className="w-full h-full bg-brutal-cyan flex items-center justify-center brutal-border overflow-hidden">
                  <span className="text-[120px] xl:text-[140px] leading-none select-none">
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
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
