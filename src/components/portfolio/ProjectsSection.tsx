"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Check } from "lucide-react";
import { projects, socialLinks, type Project } from "@/lib/data";

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.github && { label: "Code", href: project.github, kind: "code" },
    ...(project.extraLinks ?? []).map((l) => ({ ...l, kind: "code" })),
    project.liveDemo && { label: "Live Demo", href: project.liveDemo, kind: "live" },
  ].filter(Boolean) as { label: string; href: string; kind: string }[];

  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mt-4 md:mt-5">
      {links.map((link) => (
        <motion.a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`brutal-btn px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
            link.kind === "live" ? "text-black" : "bg-black text-white"
          }`}
          style={link.kind === "live" ? { backgroundColor: project.color } : undefined}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {link.kind === "live" ? (
            <ExternalLink className="w-4 h-4" />
          ) : (
            <Github className="w-4 h-4" />
          )}
          {link.label}
        </motion.a>
      ))}
    </div>
  );
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <div className="brutal-card bg-background overflow-hidden h-full flex flex-col">
      {/* Cover */}
      <div
        className={`relative w-full overflow-hidden border-b-[3px] border-black dark:border-white ${
          featured ? "h-40 md:h-48" : "h-28 md:h-32"
        }`}
        style={{ backgroundColor: project.color }}
      >
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-end p-4" aria-hidden>
            <span
              className={`font-black uppercase leading-none text-black/90 ${
                featured ? "text-4xl md:text-5xl" : "text-3xl"
              }`}
            >
              {project.title}
            </span>
          </div>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-black text-white brutal-btn px-2.5 py-1 text-[10px] md:text-xs">
            {project.kind}
          </span>
          <span className="bg-white text-black brutal-btn px-2.5 py-1 text-[10px] md:text-xs">
            {project.year}
          </span>
        </div>
        {project.status === "in-progress" && (
          <span className="absolute top-3 right-3 bg-white text-black brutal-btn px-2.5 py-1 text-[10px] md:text-xs">
            In Progress
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 md:p-6 flex-1 flex flex-col">
        {/* Title is already on the cover when there is no screenshot */}
        <h3
          className={`font-black uppercase dark:text-white ${
            featured ? "text-2xl md:text-3xl" : "text-xl"
          } ${project.image ? "" : "sr-only"}`}
        >
          {project.title}
        </h3>
        <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
          {project.tagline}
        </p>
        <p className="mt-3 text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
          {project.description}
        </p>

        {featured && project.highlights.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {project.highlights.map((h) => (
              <li
                key={h}
                className="flex gap-2 text-sm text-gray-700 dark:text-gray-300"
              >
                <Check
                  className="w-4 h-4 mt-0.5 shrink-0 p-0.5 brutal-border text-black"
                  style={{ backgroundColor: project.color }}
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex-1" />

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 md:gap-2 mt-4">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-bold px-2 py-1 brutal-border bg-gray-100 dark:bg-gray-800 dark:text-white"
            >
              {tech}
            </span>
          ))}
        </div>

        <ProjectLinks project={project} />
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const github = socialLinks.find((l) => l.icon === "github");

  return (
    <section id="projects" className="py-20 md:py-28 relative" ref={ref}>
      {/* Decorative */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10 md:mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight dark:text-white">
            My{" "}
            <span className="inline-block bg-brutal-pink text-white px-3 py-1 brutal-border transform rotate-1">
              Projects
            </span>
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-2xl text-base md:text-lg">
            My capstone, client work and the things I build on my own time.
          </p>
        </motion.div>

        {/* Featured */}
        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              className={i === 0 ? "md:col-span-2" : ""}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <ProjectCard project={project} featured />
            </motion.div>
          ))}
        </div>

        {/* More projects */}
        {others.length > 0 && (
          <>
            <h3 className="mt-14 md:mt-16 mb-6 text-xl md:text-2xl font-black uppercase dark:text-white">
              More things I&apos;ve built
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {others.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <ProjectCard project={project} featured={false} />
                </motion.div>
              ))}
            </div>
          </>
        )}

        {github && (
          <div className="mt-10 text-center">
            <motion.a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn bg-brutal-yellow text-black px-6 py-3 text-sm inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-4 h-4" />
              See everything on GitHub
            </motion.a>
          </div>
        )}
      </div>
    </section>
  );
}
