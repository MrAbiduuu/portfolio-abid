"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const images = [
  {
    src: "/Projects/Bazardor_online.JPG",
    alt: "Bazardor online market",
    title: "Bazardor",
    category: "Web Application",
    description:
      "An online market platform designed to make everyday shopping easier.",
    number: "01",
  },
  {
    src: "/Projects/DreamTeam.JPG",
    alt: "DreamTeam project",
    title: "DreamTeam",
    category: "Web Application",
    description:
      "A modern project focused on teamwork, clean UI, and a smooth user experience.",
    number: "02",
  },
  {
    src: "/Projects/Fitlog.JPG",
    alt: "FitLog fitness tracker",
    title: "FitLog",
    category: "Fitness Application",
    description:
      "A fitness tracking application for managing workouts and personal fitness plans.",
    number: "03",
  },
];

export default function ImageCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const changeSlide = (newDirection: number) => {
    setDirection(newDirection);
    setCurrent((prev) => (prev + newDirection + images.length) % images.length);
  };

  const project = images[current];

  return (
    <section className="mx-auto w-full max-w-5xl overflow-hidden py-8">
      {/* Heading */}
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Selected Work
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-base-content sm:text-4xl">
            Featured <span className="text-primary">Projects.</span>
          </h2>
        </div>

        <p className="hidden text-sm text-base-content/50 sm:block">
          Explore my work
        </p>
      </div>

      {/* Carousel */}
      <div className="relative">
        <div className="relative min-h-110 overflow-hidden rounded-3xl border border-base-300 bg-base-200 shadow-2xl sm:min-h-130">
          {/* Background decoration */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={project.src}
              custom={direction}
              initial={{
                opacity: 0,
                x: direction * 100,
                rotateY: direction * -8,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                x: 0,
                rotateY: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                x: direction * -100,
                rotateY: direction * 8,
                scale: 0.96,
              }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid min-h-110 grid-cols-1 sm:min-h-130 md:grid-cols-2"
            >
              {/* Project image */}
              <div className="group relative min-h-64 overflow-hidden bg-base-300 md:min-h-full">
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  priority={current === 0}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/10" />

                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs font-medium tracking-widest text-white backdrop-blur-md">
                  {project.category}
                </span>

                <span className="absolute bottom-5 left-5 text-6xl font-black text-white/70 sm:text-8xl">
                  {project.number}
                </span>
              </div>

              {/* Project information */}
              <div className="relative flex flex-col justify-center p-6 sm:p-10 md:p-12">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-10 bg-primary" />
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
                    Featured Project
                  </span>
                </div>

                <motion.h3
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.4 }}
                  className="text-4xl font-black tracking-tight text-base-content sm:text-5xl"
                >
                  {project.title}
                  <span className="text-primary">.</span>
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="mt-5 max-w-md text-base leading-7 text-base-content/65"
                >
                  {project.description}
                </motion.p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="/projects"
                    className="btn btn-primary rounded-full px-6 shadow-lg shadow-primary/10 transition-all duration-300 hover:-translate-y-1"
                  >
                    Explore Projects
                    <FaArrowUpRightFromSquare />
                  </a>
                </div>

                <div className="mt-10 border-t border-base-300 pt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-widest text-base-content/45">
                      Project showcase
                    </span>
                    <span className="text-sm font-bold text-base-content">
                      {project.number}
                      <span className="text-base-content/35">
                        {" "}
                        / {String(images.length).padStart(2, "0")}
                      </span>
                    </span>
                  </div>

                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-base-300">
                    <motion.div
                      key={current}
                      initial={{ width: 0 }}
                      animate={{
                        width: `${((current + 1) / images.length) * 100}%`,
                      }}
                      transition={{ duration: 0.45 }}
                      className="h-full rounded-full bg-primary"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Floating navigation */}
          <div className="absolute right-4 top-4 z-10 flex gap-2 sm:right-6 sm:top-6">
            <button
              onClick={() => changeSlide(-1)}
              aria-label="Previous project"
              className="btn btn-circle border border-white/20 bg-black/40 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-primary hover:bg-primary hover:text-primary-content"
            >
              <FaChevronLeft />
            </button>

            <button
              onClick={() => changeSlide(1)}
              aria-label="Next project"
              className="btn btn-circle border border-white/20 bg-black/40 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-primary hover:bg-primary hover:text-primary-content"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>

      {/* Thumbnail navigation */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        {images.map((image, index) => (
          <button
            key={image.src}
            onClick={() => {
              setDirection(index > current ? 1 : -1);
              setCurrent(index);
            }}
            aria-label={`Show ${image.title}`}
            aria-pressed={current === index}
            className={`group relative overflow-hidden rounded-xl border text-left transition-all duration-300 ${
              current === index
                ? "border-primary ring-1 ring-primary/40"
                : "border-base-300 opacity-60 hover:border-primary/60 hover:opacity-100"
            }`}
          >
            <div className="relative aspect-video">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 33vw, 300px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            <div className="bg-base-200 px-3 py-2 sm:px-4 sm:py-3">
              <p className="truncate text-xs font-semibold text-base-content sm:text-sm">
                {image.title}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
