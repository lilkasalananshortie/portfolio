"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Send,
  Mail,
  Download,
  CheckCircle,
} from "lucide-react";
import { profile, socialLinks } from "@/lib/data";
import { SocialIcon, socialColors } from "./SocialIcons";

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // No backend/email service is configured, so the form opens the
  // visitor's email app with everything pre-filled. To receive messages
  // directly, swap this for Formspree, Resend or a Next.js API route.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setIsSubmitted(true);
    e.currentTarget.reset();
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight dark:text-white">
            Get In{" "}
            <span className="inline-block bg-brutal-orange text-white px-3 py-1 brutal-border transform -rotate-1">
              Touch
            </span>
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            Want to collaborate, have a question, or just want to say hi?
            I&apos;d love to hear from you. Let&apos;s connect and build
            something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-bold uppercase tracking-wider mb-2 dark:text-white"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full brutal-border p-3 bg-background text-foreground font-medium text-sm focus:outline-none focus:ring-2 focus:ring-brutal-yellow placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-wider mb-2 dark:text-white"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full brutal-border p-3 bg-background text-foreground font-medium text-sm focus:outline-none focus:ring-2 focus:ring-brutal-yellow placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-bold uppercase tracking-wider mb-2 dark:text-white"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="What's this about?"
                  className="w-full brutal-border p-3 bg-background text-foreground font-medium text-sm focus:outline-none focus:ring-2 focus:ring-brutal-yellow placeholder:text-gray-400"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-bold uppercase tracking-wider mb-2 dark:text-white"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project or just say hi..."
                  className="w-full brutal-border p-3 bg-background text-foreground font-medium text-sm focus:outline-none focus:ring-2 focus:ring-brutal-yellow resize-none placeholder:text-gray-400"
                />
              </div>

              <motion.button
                type="submit"
                className={`brutal-btn w-full py-3 md:py-4 text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 ${
                  isSubmitted
                    ? "bg-green-500 text-white"
                    : "bg-brutal-yellow text-black"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitted}
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Opening your email app…
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="space-y-4 md:space-y-5"
          >
            {/* Email Card */}
            <div className="brutal-card bg-brutal-pink text-white p-5 md:p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="brutal-btn bg-white text-brutal-pink p-2">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-lg uppercase">Email Me</h3>
                  <p className="text-sm opacity-90 break-all">{profile.email}</p>
                </div>
              </div>
              <motion.a
                href={`mailto:${profile.email}`}
                className="brutal-btn bg-white text-brutal-pink px-4 py-2 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="w-4 h-4" />
                Send Email
              </motion.a>
            </div>

            {/* Resume Download */}
            <div className="brutal-card bg-brutal-cyan text-black p-5 md:p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="brutal-btn bg-black text-brutal-cyan p-2">
                  <Download className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-lg uppercase">Resume</h3>
                  <p className="text-sm opacity-80">
                    {profile.resumeUrl
                      ? "Download my latest resume"
                      : "Resume available on request"}
                  </p>
                </div>
              </div>
              {profile.resumeUrl ? (
                <motion.a
                  href={profile.resumeUrl}
                  download
                  className="brutal-btn bg-black text-brutal-cyan px-4 py-2 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </motion.a>
              ) : (
                <motion.a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    "Resume request"
                  )}`}
                  className="brutal-btn bg-black text-brutal-cyan px-4 py-2 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Mail className="w-4 h-4" />
                  Request Resume
                </motion.a>
              )}
            </div>

            {/* Social Links */}
            <div className="brutal-card bg-background p-5 md:p-6">
              <h3 className="font-black text-lg uppercase mb-3 dark:text-white">
                Follow Me
              </h3>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`brutal-btn ${socialColors[social.icon]} p-3`}
                    whileHover={{
                      scale: 1.15,
                      rotate: 5,
                    }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={social.label}
                  >
                    <SocialIcon icon={social.icon} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
