"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/data";

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
      dragFree: true,
    },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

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
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 md:mb-14 gap-4"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight dark:text-white">
              My{" "}
              <span className="inline-block bg-brutal-pink text-white px-3 py-1 brutal-border transform rotate-1">
                Projects
              </span>
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-xl text-base md:text-lg">
              Things I&apos;ve built and things I&apos;m building — school
              work, personal projects and experiments.
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex gap-2">
            <motion.button
              onClick={scrollPrev}
              className="brutal-btn bg-brutal-yellow text-black p-3"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous project"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              onClick={scrollNext}
              className="brutal-btn bg-brutal-cyan text-black p-3"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next project"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-5 md:gap-6">
              {projects.map((project, i) => (
                <motion.div
                  key={project.id}
                  className="flex-none w-[85vw] sm:w-[70vw] md:w-[45vw] lg:w-[38vw]"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <div className="brutal-card bg-background overflow-hidden h-full flex flex-col">
                    {/* Project Image */}
                    <div
                      className="relative w-full h-48 md:h-56 overflow-hidden"
                      style={{ borderTop: "3px solid", borderLeft: "3px solid", borderRight: "3px solid", borderColor: "currentColor" }}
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
                        <div
                          className="w-full h-full flex items-center justify-center text-5xl md:text-6xl"
                          style={{ backgroundColor: project.color }}
                          aria-hidden
                        >
                          {project.status === "planned" ? "🚧" : "🚀"}
                        </div>
                      )}
                      {/* Project number badge */}
                      <div className="absolute top-3 left-3 bg-black text-white brutal-btn px-3 py-1 text-xs font-bold">
                        #{String(project.id).padStart(2, "0")}
                      </div>
                      {project.status !== "done" && (
                        <div className="absolute top-3 right-3 bg-white text-black brutal-btn px-3 py-1 text-xs font-bold">
                          {project.status === "planned" ? "Coming Soon" : "In Progress"}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-4 md:p-6 flex-1 flex flex-col">
                      <h3 className="text-xl md:text-2xl font-black uppercase dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed flex-1">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1.5 md:gap-2 mt-3 md:mt-4">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-bold px-2 py-1 brutal-border text-black"
                            style={{ backgroundColor: project.color }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons (hidden when there is no link) */}
                      {(project.github || project.liveDemo) && (
                        <div className="flex gap-2 mt-4 md:mt-5">
                          {project.github && (
                            <motion.a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="brutal-btn bg-black text-white px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Github className="w-4 h-4" />
                              Code
                            </motion.a>
                          )}
                          {project.liveDemo && (
                            <motion.a
                              href={project.liveDemo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="brutal-btn text-black px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                              style={{ backgroundColor: project.color }}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <ExternalLink className="w-4 h-4" />
                              Live Demo
                            </motion.a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
