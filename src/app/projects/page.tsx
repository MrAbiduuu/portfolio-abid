"use client";

import { useState } from "react";
import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import Image from "next/image";
import { MdArrowOutward } from "react-icons/md";
import { motion } from "motion/react";

const projects = [
  {
    title: "FitLog",
    category: "Next.js",
    description:
      "A fitness tracking application to organize workouts and manage personal fitness plans.",
    tech: ["Next.js", "Tailwind CSS", "DaisyUI"],
    image: "/projects/Fitlog.JPG",
    liveLink: "https://assignment-6-nextjs.vercel.app/",
    demo: "",
  },
  {
    title: "Dream Team",
    category: "React",
    description:
      "A news application that fetches and displays articles through an API.",
    tech: ["Next.js", "React", "REST API"],
    image: "/projects/DreamTeam.JPG",
    liveLink: "https://makeyour-team.netlify.app/",
    demo: "",
  },
  {
    title: "Bazardor",
    category: "Next.js",
    description:
      "A market price information application designed to make everyday prices easier to explore.",
    tech: ["Next.js", "Tailwind CSS", "API"],
    image: "/projects/Bazardor_online.JPG",
    liveLink: "https://online-market-woad.vercel.app/",
    demo: "",
  },
  {
    title: "Kindora",
    category: "Next.js",
    description: "An Event Management Application",
    tech: ["Next.js", "Tailwind CSS", "API"],
    image: "/projects/Kindora.JPG",
    liveLink: "https://kindora-forntend.vercel.app/",
    demo: "",
  },
  {
    title: "Gearnest",
    category: "Next.js",
    description: "An Event Management Application",
    tech: ["Next.js", "Tailwind CSS", "API"],
    image: "/projects/Kindora.JPG",
    liveLink: "https://gearnest-client-opal.vercel.app/",
    demo: "",
  },
];

const filters = ["All", "Next.js", "React", "Full Stack"];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <motion.main className="min-h-full bg-base-100 px-5 py-10 text-base-content sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Page heading */}
        <section className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            My Work / Portfolio
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Projects<span className="text-primary">.</span>
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-base-content/70">
            A collection of projects where I turn ideas into practical web
            experiences while learning and improving my development skills.
          </p>
        </section>

        {/* Category filters */}
        <div className="mb-8 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "border-primary bg-primary text-primary-content"
                  : "border-base-300 bg-base-200 hover:border-primary hover:text-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-base-300 bg-base-200 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl"
            >
              {/* Project screenshot */}
              <div className="relative aspect-video overflow-hidden bg-base-300">
                <Image
                  height={600}
                  width={1200}
                  src={project.image}
                  alt={`${project.title} project screenshot`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full border border-primary/30 bg-base-100/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
                  {String(index + 1).padStart(2, "0")} / PROJECT
                </span>
              </div>

              {/* Project details */}
              <div className="p-5 sm:p-6">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h2 className="text-xl font-bold sm:text-2xl">
                    {project.title}
                  </h2>

                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {project.category}
                  </span>
                </div>

                <p className="min-h-14 leading-6 text-base-content/70">
                  {project.description}
                </p>

                {/* Technology stack */}
                <div className="my-5 flex flex-wrap gap-2">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-base-300 px-2.5 py-1 text-xs text-base-content/80"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project links */}
                <div className="flex flex-wrap items-center gap-4 border-t border-base-300 pt-4">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
                  >
                    <MdArrowOutward className="text-lg" />
                    Visit Site
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:opacity-70"
                    >
                      Live Demo
                      <FaArrowUpRightFromSquare />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <section className="mt-14 rounded-2xl border border-base-300 bg-base-200 p-6 text-center sm:p-10">
          <h2 className="text-2xl font-bold">Have an idea in mind?</h2>

          <p className="mx-auto mt-3 max-w-lg text-base-content/70">
            I am always interested in learning, collaborating, and building
            something useful.
          </p>

          <Link
            href="/contact"
            className="btn btn-primary mt-6 rounded-full px-7"
          >
            Lets Connect
          </Link>
        </section>
      </div>
    </motion.main>
  );
}
