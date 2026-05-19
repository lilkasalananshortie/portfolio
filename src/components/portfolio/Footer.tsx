"use client";

import { motion } from "framer-motion";
import { Zap, Heart, ArrowUp } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "./HeroSection";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t-3 border-black dark:border-white" style={{ borderTop: "3px solid" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-black text-xl md:text-2xl tracking-tight mb-3">
              <span
                className="bg-brutal-yellow text-black p-1.5 inline-block"
                style={{ border: "3px solid" }}
              >
                <Zap className="w-5 h-5 md:w-6 md:h-6" />
              </span>
              <span className="dark:text-white">
                MHAKU<span className="text-brutal-pink">.</span>DEV
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-xs">
              A student developer from the Philippines, building digital
              experiences with passion and creativity. Currently studying at STI
              Balagtas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-3 dark:text-white">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Home", href: "#hero" },
                { label: "About", href: "#about" },
                { label: "Projects", href: "#projects" },
                { label: "Skills", href: "#skills" },
                { label: "Journey", href: "#experience" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-3 dark:text-white">
              Connect
            </h3>
            <div className="flex gap-2">
              {[
                { icon: <FacebookIcon className="w-4 h-4" />, href: "https://facebook.com", color: "bg-[#1877F2] text-white" },
                { icon: <InstagramIcon className="w-4 h-4" />, href: "https://instagram.com", color: "bg-[#E4405F] text-white" },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`brutal-btn ${social.color} p-2.5`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Social link"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 md:mt-10 pt-6 border-t-2 border-black dark:border-white flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: "2px solid" }}>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium flex items-center gap-1">
            &copy; {currentYear} Mhaku Jose Manaliil. Built with{" "}
            <Heart className="w-4 h-4 text-brutal-pink fill-brutal-pink" /> and
            lots of ☕
          </p>

          <motion.button
            onClick={scrollToTop}
            className="brutal-btn bg-brutal-yellow text-black px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp className="w-4 h-4" />
            Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
