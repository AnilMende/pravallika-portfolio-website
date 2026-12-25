
import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Server,
  Database,
  GitBranch,
  Wrench,
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      "Java",
      "JavaScript (ES6+)",
      "TypeScript",
      "Python",
      "C",
    ],
  },
  {
    title: "Frontend Development",
    icon: Monitor,
    skills: [
      "React.js",
      "Redux Toolkit",
      "Context API",
      "React Hooks",
      "React Router",
      "HTML5",
      "CSS3",
      "SCSS",
      "Material UI",
      "Bootstrap",
      "Vite",
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      "Spring Boot",
      "Spring Framework",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
      "GraphQL",
      "JWT Authentication",
      "Okta",
    ],
  },
  {
    title: "Databases & Graph Technologies",
    icon: Database,
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "H2 Database",
      "Neo4j",
      "KeyLines",
    ],
  },
  {
    title: "Architecture & Core Concepts",
    icon: GitBranch,
    skills: [
      "Micro Frontend Architecture",
      "MVC Architecture",
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Graph Visualization",
      "Agile Development",
    ],
  },
  {
    title: "Tools & Testing",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "Bitbucket",
      "Maven",
      "Postman",
      "SonarQube",
      "JUnit",
      "Jest",
      "React Testing Library",
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative scroll-mt-10 overflow-hidden border-t border-white/[0.05] bg-[#0d0b15] px-6 py-24 text-white sm:px-10 lg:px-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2">
            <Code2 size={15} className="text-violet-400" />

            <span className="text-xs font-medium tracking-wider text-violet-300">
              MY TECH STACK
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Technical{" "}
            <span className="text-violet-400">Skills</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 to-purple-300" />

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400">
            Technologies, frameworks and tools I work with to
            build modern, scalable and reliable enterprise
            applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid gap-6 md:grid-cols-2">

          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-violet-500/[0.025] sm:p-8"
              >
                {/* Category Heading */}
                <div className="mb-7 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-violet-400/15 bg-violet-500/10">
                    <Icon
                      size={20}
                      className="text-violet-400"
                    />
                  </div>

                  <h3 className="text-lg font-semibold text-gray-100">
                    {category.title}
                  </h3>
                </div>

                {/* Technology Chips */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.035] px-3.5 py-2 text-sm text-gray-300 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-200"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${skillIndex % 3 === 0
                            ? "bg-violet-400"
                            : skillIndex % 3 === 1
                              ? "bg-purple-300"
                              : "bg-indigo-400"
                          }`}
                      />

                      {skill}
                    </span>
                  ))}
                </div>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default Skills;

