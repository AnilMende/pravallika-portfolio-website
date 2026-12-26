
import { motion } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  CalendarDays,
  Award,
  Sparkles,
  BookOpen,
} from "lucide-react";

const education = {
  degree: "Bachelor of Technology",
  specialization: "Computer Science and Engineering",
  institution: "Rajiv Gandhi University of Knowledge Technologies",
  shortName: "RGUKT",
  duration: "2020 – 2024",
  location: "Srikakulam, Andhra Pradesh",
  cgpa: "8.5",
};

const Education = () => {
  return (
    <section
      id="education"
      className="relative scroll-mt-10 overflow-hidden border-t border-white/[0.05] bg-[#0d0b15] px-6 py-24 text-white sm:px-10 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-600/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-5xl">

        {/* Section Heading */}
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
              ACADEMIC BACKGROUND
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            My <span className="text-violet-400">Education</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 to-purple-300" />

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400">
            My academic foundation in computer science,
            providing the knowledge and fundamentals
            behind my journey in software development.
          </p>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="group relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.025] p-6 transition-all duration-300 hover:border-violet-400/30 sm:p-10"
        >
          {/* Top gradient */}
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-600 via-purple-400 to-indigo-500" />

          {/* Decorative background */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-violet-500/[0.06] blur-[80px]" />

          <div className="relative">

            {/* Top row */}
            <div className="flex flex-wrap items-center justify-between gap-4">

              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10">
                  <GraduationCap
                    size={29}
                    className="text-violet-300"
                  />
                </div>

                <div>
                  <p className="text-xs font-medium tracking-wider text-violet-300">
                    UNDERGRADUATE DEGREE
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    Academic Qualification
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-emerald-400/20 bg-emerald-500/[0.07] px-4 py-2 text-xs font-medium text-emerald-300">
                Completed
              </span>
            </div>

            {/* Degree details */}
            <div className="mt-9">
              <h3 className="text-2xl font-bold leading-tight sm:text-3xl">
                {education.degree}
              </h3>

              <p className="mt-3 text-lg font-medium text-violet-300">
                {education.specialization}
              </p>

              <p className="mt-5 max-w-2xl text-base font-semibold leading-7 text-gray-200">
                {education.institution}
                <span className="ml-2 text-sm font-normal text-gray-500">
                  ({education.shortName})
                </span>
              </p>
            </div>

            {/* Divider */}
            <div className="my-8 border-t border-white/[0.08]" />

            {/* Details */}
            <div className="grid gap-5 sm:grid-cols-3">

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/10">
                  <CalendarDays
                    size={18}
                    className="text-violet-400"
                  />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Duration
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-200">
                    {education.duration}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/10">
                  <MapPin
                    size={18}
                    className="text-violet-400"
                  />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-200">
                    {education.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/10">
                  <Award
                    size={18}
                    className="text-violet-400"
                  />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Academic Score
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-200">
                    CGPA: {education.cgpa}/10
                  </p>
                </div>
              </div>

            </div>

            {/* Bottom highlight */}
            <div className="mt-9 flex items-center gap-3 rounded-xl border border-violet-400/10 bg-violet-500/[0.05] p-4">
              <BookOpen
                size={19}
                className="shrink-0 text-violet-400"
              />

              <p className="text-xs leading-6 text-gray-400 sm:text-sm">
                Built a strong academic foundation in computer
                science, programming and software engineering.
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Education;
