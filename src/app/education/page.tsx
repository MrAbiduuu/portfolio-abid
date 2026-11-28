import Link from "next/link";
import {
  FaGraduationCap,
  FaSchool,
  FaBookOpen,
  FaCode,
  FaLaptopCode,
  FaNetworkWired,
  FaArrowRight,
  FaCalendarAlt,
} from "react-icons/fa";
import { FaShieldHalved } from "react-icons/fa6";

const academicResults = [
  {
    exam: "PSC",
    fullName: "Primary School Certificate",
    institution: "Bhola Government High School",
    year: "2017",
    result: "5.00",
  },
  {
    exam: "JSC",
    fullName: "Junior School Certificate",
    institution: "Bhola Government High School",
    year: "2020",
    result: "5.00",
  },
  {
    exam: "SSC",
    fullName: "Secondary School Certificate",
    institution: "Bhola Government High School",
    year: "2022",
    result: "5.00",
  },
  {
    exam: "HSC",
    fullName: "Higher Secondary Certificate",
    institution: "BAF Shaheen College, Dhaka",
    year: "2024",
    result: "5.00",
  },
];

const education = [
  {
    id: 1,
    level: "UNIVERSITY EDUCATION",
    title: "B.Sc. in Computer Science & Engineering",
    institution: "Rajshahi University of Engineering & Technology",
    abbreviation: "RUET",
    period: "2024 — Present",
    status: "Currently Studying",
    description:
      "Pursuing undergraduate studies in Computer Science and Engineering, developing a foundation in computing, programming, and software development.",
    details: [
      "Programming and problem-solving",
      "Web development",
      "Computer networking",
      "Cybersecurity",
    ],
    icon: FaGraduationCap,
    current: true,
  },
  {
    id: 2,
    level: "HIGHER SECONDARY EDUCATION",
    title: "Higher Secondary Certificate (HSC)",
    institution: "BAF Shaheen College",
    abbreviation: "HSC",
    period: "2024",
    status: "Completed",
    description:
      "Completed higher secondary education, building the academic foundation for undergraduate studies and further learning in technology.",
    details: [],
    icon: FaBookOpen,
    current: false,
  },
  {
    id: 3,
    level: "SECONDARY EDUCATION",
    title: "Secondary School Certificate (SSC)",
    institution: "Bhola Government High School",
    abbreviation: "SSC",
    period: "2022",
    status: "Completed",
    description:
      "Completed secondary education and established the foundation for continued academic growth and higher studies.",
    details: [],
    icon: FaSchool,
    current: false,
  },
];

const interests = [
  {
    title: "Programming",
    description:
      "Strengthening programming fundamentals and problem-solving skills.",
    icon: FaCode,
  },
  {
    title: "Web Development",
    description:
      "Building modern, responsive web applications with contemporary technologies.",
    icon: FaLaptopCode,
  },
  {
    title: "Networking",
    description:
      "Learning network fundamentals, infrastructure, and network technologies.",
    icon: FaNetworkWired,
  },
  {
    title: "Cybersecurity",
    description:
      "Exploring security fundamentals and ways to protect digital systems.",
    icon: FaShieldHalved,
  },
];

export default function EducationPage() {
  return (
    <main className="min-h-full bg-base-100 px-5 py-10 text-base-content sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-5xl">
        {/* Hero section */}
        <section className="relative mb-14 overflow-hidden rounded-3xl border border-base-300 bg-base-200 p-6 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative z-10">
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              My Academic Journey
            </div>

            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Education
              <span className="text-primary">.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-base-content/70 sm:text-lg sm:leading-8">
              Every stage of my education is part of my journey toward becoming
              a skilled software developer. I am currently studying Computer
              Science and Engineering at RUET while exploring programming, web
              development, networking, and cybersecurity.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="badge badge-lg gap-2 border border-primary/30 bg-primary/10 py-4 text-primary">
                <FaGraduationCap />
                CSE Student
              </span>

              <span className="badge badge-lg gap-2 border border-base-300 bg-base-100 py-4">
                <FaCode />
                Tech Enthusiast
              </span>
            </div>
          </div>
        </section>

        {/* Academic timeline */}
        <section>
          <div className="mb-9">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Where Ive Studied
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              My Academic Timeline
            </h2>

            <p className="mt-3 max-w-xl leading-7 text-base-content/60">
              A look at the educational milestones that brought me to where I am
              today.
            </p>
          </div>

          <div className="relative ml-3 space-y-8 border-l-2 border-base-300 pl-6 sm:ml-5 sm:pl-9">
            {education.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.id}
                  className={`relative rounded-2xl border bg-base-200 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${
                    item.current
                      ? "border-primary/60 shadow-lg shadow-primary/5"
                      : "border-base-300 hover:border-primary/40"
                  }`}
                >
                  {/* Timeline marker */}
                  <div
                    className={`absolute -left-[37px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-4 border-base-100 sm:-left-[50px] ${
                      item.current ? "bg-primary" : "bg-base-content/30"
                    }`}
                  >
                    {item.current && (
                      <span className="h-1.5 w-1.5 rounded-full bg-primary-content" />
                    )}
                  </div>

                  {/* Card header */}
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${
                          item.current
                            ? "bg-primary text-primary-content"
                            : "bg-base-300 text-primary"
                        }`}
                      >
                        <Icon className="text-xl sm:text-2xl" />
                      </div>

                      <div>
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.17em] text-primary sm:text-xs">
                          {item.level}
                        </p>

                        <h3 className="text-lg font-bold leading-snug sm:text-xl">
                          {item.title}
                        </h3>

                        <p className="mt-2 font-medium text-base-content/75">
                          {item.institution}
                        </p>

                        <p className="mt-1 text-sm text-base-content/50">
                          {item.abbreviation}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                      <span
                        className={`badge ${
                          item.current ? "badge-primary" : "badge-ghost"
                        }`}
                      >
                        {item.status}
                      </span>

                      <span className="inline-flex items-center gap-2 text-sm text-base-content/60">
                        <FaCalendarAlt className="text-primary" />
                        {item.period}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-5 text-sm leading-7 text-base-content/70 sm:text-base">
                    {item.description}
                  </p>

                  {/* Current university focus areas */}
                  {item.details.length > 0 && (
                    <div className="mt-5 border-t border-base-300 pt-5">
                      <p className="mb-3 text-sm font-semibold">
                        Areas of Interest
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {item.details.map((detail) => (
                          <span
                            key={detail}
                            className="rounded-lg border border-base-300 bg-base-100 px-3 py-2 text-xs text-base-content/80 transition-colors hover:border-primary/50"
                          >
                            {detail}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Academic Result  */}
        <section className="mt-16">
          <div className="mb-8">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Academic Record
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Academic Results<span className="text-primary">.</span>
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-base-content/60">
              An overview of my academic journey from primary education to
              higher secondary education.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-200">
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="border-b border-base-300 bg-base-300/50 text-base-content/70">
                    <th>Examination</th>
                    <th>Institution</th>
                    <th>Passing Year</th>
                    <th>Result</th>
                  </tr>
                </thead>

                <tbody>
                  {academicResults.map((item) => (
                    <tr
                      key={item.exam}
                      className="border-b border-base-300 transition-colors duration-200 hover:bg-primary/5"
                    >
                      <td>
                        <div className="font-bold text-primary">
                          {item.exam}
                        </div>
                        <div className="mt-1 text-xs text-base-content/50">
                          {item.fullName}
                        </div>
                      </td>

                      <td className="min-w-48 text-sm">{item.institution}</td>

                      <td className="text-sm">{item.year || "—"}</td>

                      <td>
                        {item.result ? (
                          <span className="badge badge-primary">
                            {item.result}
                          </span>
                        ) : (
                          <span className="text-base-content/40">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-3 text-xs text-base-content/50">
            Results will be displayed once the academic details are added.
          </p>
        </section>

        {/* Technical interests */}
        <section className="mt-16">
          <div className="mb-8">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Beyond the Classroom
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              What Im Exploring
              <span className="text-primary">.</span>
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-base-content/60">
              Alongside my academic studies, I am interested in developing
              practical skills in these technical areas.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {interests.map((interest) => {
              const Icon = interest.icon;

              return (
                <article
                  key={interest.title}
                  className="group rounded-2xl border border-base-300 bg-base-200 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 sm:p-6"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-content">
                    <Icon className="text-xl" />
                  </div>

                  <h3 className="text-lg font-bold">{interest.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-base-content/65">
                    {interest.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="mt-14 rounded-3xl border border-base-300 bg-base-200 p-6 text-center sm:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <FaGraduationCap className="text-2xl" />
          </div>

          <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
            Always Learning. Always Growing.
          </h2>

          <p className="mx-auto mt-3 max-w-xl leading-7 text-base-content/65">
            I believe that continuous learning and practical experience are
            essential to becoming a better developer. I look forward to
            exploring new technologies and opportunities.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/projects"
              className="btn btn-primary rounded-full px-6"
            >
              Explore My Projects
              <FaArrowRight />
            </Link>

            <Link href="/contact" className="btn btn-outline rounded-full px-6">
              Contact Me
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
