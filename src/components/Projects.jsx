
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Network,
  ShieldCheck,
  ArrowUpRight,
  ChevronDown,
  Layers3,
  Code2,
  Database,
  Workflow,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    id: 1,
    number: "01",
    title: "Enterprise Fraud Knowledge Platform",
    subtitle: "Citizens Bank Implementation",
    period: "April 2026 – Present",
    featured: true,
    category: "Enterprise Application",
    icon: ShieldCheck,
    description:
      "An enterprise fraud knowledge and investigation platform that helps users explore relationships between connected entities through interactive graph visualizations and data-driven investigation workflows.",
    overview:
      "Contributing to the client implementation and enhancement of the platform, working across frontend development, backend services, graph visualization and authentication integration.",
    highlights: [
      "Contributing to the development and client implementation of an enterprise fraud knowledge platform for Citizens Bank, building on the product initially developed at DataEconomy.",
      "Developing frontend functionalities using ReactJS, TypeScript, JavaScript, HTML5, CSS3, SCSS, and Material UI, while enhancing existing application screens and usability.",
      "Developing backend functionalities using Java and Spring Boot, implementing RESTful APIs, business logic, and database interactions with Spring Data JPA and Hibernate.",
      "Developing interactive graph visualization features using KeyLines, enabling users to explore relationships and investigate connected entities through visual representations.",
      "Integrating graph visualization components with backend API responses to dynamically display investigation data and graph structures.",
      "Working on Micro Frontend architecture, supporting the integration of AML, Fraud, KYC, and shared UI modules.",
      "Implementing authentication and access-related integration using Okta, while handling API responses, validations, and dynamic data rendering.",
      "Resolving UI and integration defects, improving application usability, addressing SonarQube code quality issues, and collaborating with team members on client requirements and application demonstrations."
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "KeyLines",
      "Micro Frontends",
      "Okta",
      "Material UI",
      "SonarQube",
    ],
    capabilities: [
      "Graph Visualization",
      "Enterprise APIs",
      "Authentication",
      "Micro Frontends",
    ],
  },
  {
    id: 2,
    number: "02",
    title: "Enterprise Fraud Knowledge Platform",
    subtitle: "Initial Product Development",
    period: "November 2024 – March 2026",
    featured: false,
    category: "Product Development",
    icon: Network,
    description:
      "The initial development phase of an enterprise fraud knowledge and investigation platform, bringing together frontend interfaces, backend services, database operations and graph-based exploration.",
    overview:
      "Contributed to building application modules and reusable components, integrating frontend and backend services, and developing interactive investigation workflows.",
    highlights: [
      "Contributed to developing an enterprise fraud knowledge and investigation platform using ReactJS, TypeScript, Java, and Spring Boot.",
      "Developed application screens and reusable frontend components using ReactJS, TypeScript, JavaScript, HTML5, CSS3, SCSS, and Material UI, improving maintainability and consistency across modules.",
      "Integrated frontend modules with backend services using REST APIs, handling API responses and dynamic data rendering.",
      "Developed backend functionalities using Java and Spring Boot, implementing REST APIs and CRUD operations.",
      "Followed Controller-Service-Repository architecture and worked with Spring Data JPA and Hibernate for database interactions and data management using SQL.",
      "Developed interactive graph visualization features and investigation workflows using KeyLines.",
      "Participated in debugging, resolving UI and integration issues, and improving application performance.",
      "Collaborated with team members on requirements and feature development, participating in code reviews, testing, and product demonstrations throughout the development lifecycle."
      
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "Java",
      "Spring Boot",
      "REST APIs",
      "Spring Data JPA",
      "Hibernate",
      "SQL",
      "KeyLines",
      "Material UI",
    ],
    capabilities: [
      "Reusable Components",
      "REST",
      "CRUD Operations",
      "Graph Workflows",
    ],
  },
];

const ProjectVisual = ({ featured }) => {
  return (
    <div className="relative flex min-h-[230px] items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[#11101a] p-5 sm:min-h-[280px]">

      {/* Background effects */}
      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-600/20 blur-[80px]" />
      <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-indigo-600/10 blur-[70px]" />

      {featured ? (
        <div className="relative w-full max-w-sm">

          {/* Graph visualization illustration */}
          <div className="rounded-2xl border border-violet-400/20 bg-[#171522]/90 p-5 shadow-2xl shadow-violet-950/40">

            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Network size={16} className="text-violet-400" />
                <span className="text-xs font-semibold text-gray-200">
                  Entity Relationship Map
                </span>
              </div>

              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>

            <div className="relative mx-auto h-40 w-full">

              <svg
                viewBox="0 0 320 160"
                className="absolute inset-0 h-full w-full"
                fill="none"
              >
                <path d="M160 80 L65 35" stroke="#8B5CF6" strokeWidth="1.5" opacity=".6" />
                <path d="M160 80 L255 35" stroke="#8B5CF6" strokeWidth="1.5" opacity=".6" />
                <path d="M160 80 L65 130" stroke="#8B5CF6" strokeWidth="1.5" opacity=".6" />
                <path d="M160 80 L255 130" stroke="#8B5CF6" strokeWidth="1.5" opacity=".6" />
                <path d="M65 35 L255 35" stroke="#64748B" strokeWidth="1" opacity=".4" />
                <path d="M65 130 L255 130" stroke="#64748B" strokeWidth="1" opacity=".4" />
              </svg>

              <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-violet-300/50 bg-violet-500/20 shadow-[0_0_25px_rgba(139,92,246,0.25)]">
                <ShieldCheck size={25} className="text-violet-300" />
              </div>

              {[
                { x: "7%", y: "7%", icon: "user" },
                { x: "73%", y: "7%", icon: "database" },
                { x: "7%", y: "66%", icon: "network" },
                { x: "73%", y: "66%", icon: "user" },
              ].map((node, index) => (
                <div
                  key={index}
                  style={{ left: node.x, top: node.y }}
                  className="absolute flex h-10 w-10 items-center justify-center rounded-full border border-indigo-300/30 bg-[#242035]"
                >
                  {node.icon === "database" ? (
                    <Database size={16} className="text-indigo-300" />
                  ) : node.icon === "network" ? (
                    <Network size={16} className="text-indigo-300" />
                  ) : (
                    <div className="h-3 w-3 rounded-full bg-indigo-300" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-between border-t border-white/[0.07] pt-4 text-[10px] text-gray-400">
              <span>Connected entities</span>
              <span className="text-violet-300">Graph exploration</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative w-full max-w-sm rounded-2xl border border-violet-400/15 bg-[#171522]/90 p-5 shadow-2xl shadow-violet-950/30">

          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Workflow size={17} className="text-violet-400" />
              <span className="text-xs font-semibold text-gray-200">
                Application Architecture
              </span>
            </div>
            <Layers3 size={17} className="text-gray-500" />
          </div>

          <div className="space-y-3">
            {[
              { name: "Frontend", detail: "React.js · TypeScript" },
              { name: "Backend Services", detail: "Java · Spring Boot" },
              { name: "Data Layer", detail: "JPA · Hibernate · SQL" },
            ].map((item, index) => (
              <div key={item.name}>
                <div className="rounded-lg border border-white/10 bg-white/[0.035] p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-violet-500/10">
                      {index === 0 ? (
                        <Code2 size={16} className="text-violet-400" />
                      ) : index === 1 ? (
                        <Workflow size={16} className="text-violet-400" />
                      ) : (
                        <Database size={16} className="text-violet-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-200">
                        {item.name}
                      </p>
                      <p className="mt-1 text-[10px] text-gray-500">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>

                {index !== 2 && (
                  <div className="mx-auto h-3 w-px bg-violet-400/40" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const Projects = () => {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section
      id="projects"
      className="relative scroll-mt-10 overflow-hidden border-t border-white/[0.05] bg-[#0d0b15] px-6 py-24 text-white sm:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-violet-600/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2">
            <Sparkles size={15} className="text-violet-400" />
            <span className="text-xs font-medium tracking-wider text-violet-300">
              SELECTED WORK
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Featured{" "}
            <span className="text-violet-400">Projects</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 to-purple-300" />

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400">
            A closer look at the enterprise applications,
            technologies and engineering contributions
            that have shaped my professional journey.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="space-y-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const isExpanded = expandedId === project.id;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-all duration-300 hover:border-violet-400/25"
              >
                <div className="grid lg:grid-cols-2">

                  {/* Project Visual */}
                  <div className="p-4 sm:p-6">
                    <ProjectVisual featured={project.featured} />
                  </div>

                  {/* Project Information */}
                  <div className="flex flex-col justify-center p-6 pt-2 sm:p-8 lg:py-10">

                    <div className="mb-5 flex flex-wrap items-center gap-3">
                      <span className="text-sm font-bold tracking-widest text-violet-400">
                        PROJECT {project.number}
                      </span>

                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-gray-400">
                        {project.category}
                      </span>
                    </div>

                    <p className="mb-2 text-sm font-medium text-violet-300">
                      {project.subtitle}
                    </p>

                    <h3 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-xs text-gray-500">
                      {project.period}
                    </p>

                    <p className="mt-5 text-sm leading-7 text-gray-400">
                      {project.description}
                    </p>

                    {/* Capabilities */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.capabilities.map((capability) => (
                        <span
                          key={capability}
                          className="rounded-md border border-violet-400/15 bg-violet-500/[0.06] px-3 py-2 text-xs text-violet-200"
                        >
                          {capability}
                        </span>
                      ))}
                    </div>

                    {/* Expand Button */}
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(
                          isExpanded ? null : project.id
                        )
                      }
                      aria-expanded={isExpanded}
                      className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-violet-300 transition-colors hover:text-white"
                    >
                      {isExpanded
                        ? "Show Less"
                        : "Explore Contributions"}

                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Expanded Content */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/[0.07] bg-white/[0.015] p-6 sm:p-8">

                        <p className="max-w-4xl text-sm leading-7 text-gray-400">
                          {project.overview}
                        </p>

                        {/* Contributions */}
                        <div className="mt-7">
                          <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-200">
                            <CheckCircle2
                              size={17}
                              className="text-violet-400"
                            />
                            Key Contributions
                          </h4>

                          <div className="grid gap-3 md:grid-cols-2">
                            {project.highlights.map((highlight) => (
                              <div
                                key={highlight}
                                className="flex items-start gap-3 rounded-lg border border-white/[0.05] bg-white/[0.02] p-4"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />

                                <p className="text-sm leading-6 text-gray-400">
                                  {highlight}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Technologies */}
                        <div className="mt-7 border-t border-white/[0.07] pt-6">
                          <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-200">
                            <Layers3
                              size={17}
                              className="text-violet-400"
                            />
                            Technology Stack
                          </h4>

                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((technology) => (
                              <span
                                key={technology}
                                className="rounded-full border border-violet-400/15 bg-violet-500/[0.06] px-3 py-1.5 text-xs text-gray-300"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Projects;
