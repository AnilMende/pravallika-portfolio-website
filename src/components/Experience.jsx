
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Building2,
    CalendarDays,
    MapPin,
    BriefcaseBusiness,
    ArrowUpRight,
    ChevronDown,
    CheckCircle2,
    Code2,
    Layers3,
} from "lucide-react";

const experienceData = [
    {
        id: 1,
        role: "Software Engineer",
        type: "Full-time",
        duration: "November 2025 – Present",
        current: true,
        summary:
            "Contributing to enterprise application development and client implementations using modern frontend and backend technologies.",
        responsibilities: [
            "Developing and enhancing frontend functionalities using React.js, TypeScript and Material UI.",
            "Building backend functionalities using Java and Spring Boot, including REST APIs and business logic.",
            "Developing interactive graph visualizations using KeyLines.",
            "Working with Micro Frontend architecture and integrating AML, Fraud, KYC and shared UI modules.",
            "Implementing authentication and access-related integrations using Okta.",
            "Improving application quality through debugging, integration fixes and SonarQube analysis.",
        ],
        technologies: [
            "React.js",
            "TypeScript",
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
    },
    {
        id: 2,
        role: "Trainee Engineer",
        type: "Full-time",
        duration: "November 2024 – October 2025",
        current: false,
        summary:
            "Contributed to the development of an enterprise fraud knowledge and investigation platform, working across frontend and backend development.",
        responsibilities: [
            "Developed application screens and reusable frontend components using React.js and TypeScript.",
            "Integrated frontend modules with backend services using REST APIs and GraphQL.",
            "Implemented backend functionalities and CRUD operations using Java and Spring Boot.",
            "Worked with Controller-Service-Repository architecture, Spring Data JPA and Hibernate.",
            "Worked with SQL and database operations to support application functionalities.",
            "Developed interactive graph visualization and investigation workflows using KeyLines.",
            "Participated in debugging, code reviews, testing and application improvements.",
        ],
        technologies: [
            "React.js",
            "TypeScript",
            "JavaScript",
            "Java",
            "Spring Boot",
            "GraphQL",
            "REST APIs",
            "Hibernate",
            "SQL",
            "KeyLines",
            "Material UI",
        ],
    },
];

const Experience = () => {
    const [expandedId, setExpandedId] = useState(1);

    return (
        <section
            id="experience"
            className="relative scroll-mt-10 overflow-hidden border-t border-white/[0.05] bg-[#09090f] px-6 py-24 text-white sm:px-10 lg:px-16"
        >
            {/* Background Glow */}
            <div className="pointer-events-none absolute -left-40 top-32 h-96 w-96 rounded-full bg-violet-600/[0.06] blur-[130px]" />

            <div className="relative mx-auto max-w-6xl">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-16"
                >
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2">
                        <BriefcaseBusiness
                            size={15}
                            className="text-violet-400"
                        />
                        <span className="text-xs font-medium tracking-wider text-violet-300">
                            CAREER JOURNEY
                        </span>
                    </div>

                    <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
                        My Professional{" "}
                        <span className="text-violet-400">
                            Experience
                        </span>
                    </h2>

                    <p className="mt-5 max-w-xl text-base leading-7 text-gray-400">
                        My professional growth, the roles I've taken on,
                        and the enterprise solutions I've contributed to
                        throughout my career.
                    </p>
                </motion.div>

                {/* Company Information */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-10 flex flex-col gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7"
                >
                    <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10">
                            <Building2
                                size={27}
                                className="text-violet-400"
                            />
                        </div>

                        <div>
                            <h3 className="text-xl font-bold tracking-wide">
                                DATAECONOMY
                            </h3>

                            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-400">
                                <span className="flex items-center gap-1.5">
                                    <MapPin size={14} />
                                    Hyderabad, India
                                </span>

                                <span className="hidden text-gray-600 sm:inline">•</span>

                                <span className="flex items-center gap-1.5">
                                    <BriefcaseBusiness size={14} />
                                    Full-time
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="sm:text-right">
                        <p className="text-sm font-medium text-violet-300">
                            November 2024 – Present
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                            Professional Career
                        </p>
                    </div>
                </motion.div>

                {/* Role Timeline */}
                <div className="relative">

                    {/* Vertical Timeline */}
                    <div className="absolute bottom-10 left-[17px] top-8 w-px bg-gradient-to-b from-violet-400 via-violet-500/50 to-transparent sm:left-[25px]" />

                    <div className="space-y-6">

                        {experienceData.map((experience, index) => {
                            const isExpanded = expandedId === experience.id;

                            return (
                                <motion.div
                                    key={experience.id}
                                    initial={{ opacity: 0, x: 25 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.15,
                                    }}
                                    className="relative flex gap-5 sm:gap-8"
                                >
                                    {/* Timeline Node */}
                                    <div className="relative z-10 mt-7 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-violet-400/40 bg-[#171322] sm:mt-8 sm:h-[50px] sm:w-[50px]">
                                        <div className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.8)]" />
                                    </div>

                                    {/* Experience Card */}
                                    <div className="min-w-0 flex-1">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setExpandedId(
                                                    isExpanded ? null : experience.id
                                                )
                                            }
                                            aria-expanded={isExpanded}
                                            className={`group flex w-full flex-col gap-4 rounded-xl border p-5 text-left transition-all duration-300 sm:flex-row sm:items-center sm:justify-between sm:p-7 ${isExpanded
                                                    ? "border-violet-400/30 bg-violet-500/[0.055]"
                                                    : "border-white/[0.07] bg-white/[0.025] hover:border-violet-400/25 hover:bg-violet-500/[0.035]"
                                                }`}
                                        >

                                            <div className="flex min-w-0 items-center gap-4">

                                                {/* Role Icon */}
                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-violet-400/15 bg-violet-500/10">
                                                    <BriefcaseBusiness
                                                        size={21}
                                                        className="text-violet-400"
                                                    />
                                                </div>

                                                <div className="min-w-0">
                                                    <h3 className="text-lg font-semibold text-white sm:text-xl">
                                                        {experience.role}
                                                    </h3>

                                                    <p className="mt-1 text-sm text-gray-400">
                                                        DATAECONOMY · {experience.type}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between gap-4 sm:justify-end">

                                                <div className="flex items-center gap-2 text-xs text-gray-400 sm:text-sm">
                                                    <CalendarDays
                                                        size={15}
                                                        className="shrink-0 text-violet-400"
                                                    />
                                                    <span>{experience.duration}</span>
                                                </div>

                                                {experience.current && (
                                                    <span className="hidden rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300 md:inline-flex">
                                                        Present
                                                    </span>
                                                )}

                                                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isExpanded
                                                        ? "rotate-45 border-violet-400 bg-violet-500 text-white"
                                                        : "border-white/15 text-gray-400 group-hover:border-violet-400 group-hover:text-violet-300"
                                                    }`}>
                                                    <ArrowUpRight size={17} />
                                                </div>

                                            </div>
                                        </button>

                                        {/* Expandable Details */}
                                        <AnimatePresence initial={false}>
                                            {isExpanded && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.35 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="mt-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-5 sm:p-7">

                                                        <p className="text-sm leading-7 text-gray-400">
                                                            {experience.summary}
                                                        </p>

                                                        {/* Responsibilities */}
                                                        <div className="mt-7">
                                                            <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-200">
                                                                <Code2
                                                                    size={17}
                                                                    className="text-violet-400"
                                                                />
                                                                Key Responsibilities
                                                            </h4>

                                                            <div className="space-y-3">
                                                                {experience.responsibilities.map(
                                                                    (item) => (
                                                                        <div
                                                                            key={item}
                                                                            className="flex items-start gap-3"
                                                                        >
                                                                            <CheckCircle2
                                                                                size={16}
                                                                                className="mt-1 shrink-0 text-violet-400"
                                                                            />

                                                                            <p className="text-sm leading-6 text-gray-400">
                                                                                {item}
                                                                            </p>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>

                                                        {/* Technologies */}
                                                        <div className="mt-7 border-t border-white/[0.07] pt-6">
                                                            <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-200">
                                                                <Layers3
                                                                    size={17}
                                                                    className="text-violet-400"
                                                                />
                                                                Technologies
                                                            </h4>

                                                            <div className="flex flex-wrap gap-2">
                                                                {experience.technologies.map(
                                                                    (technology) => (
                                                                        <span
                                                                            key={technology}
                                                                            className="rounded-full border border-violet-400/15 bg-violet-500/[0.06] px-3 py-1.5 text-xs text-gray-300 transition-colors hover:border-violet-400/40 hover:text-violet-300"
                                                                        >
                                                                            {technology}
                                                                        </span>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>

                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                    </div>
                                </motion.div>
                            );
                        })}

                    </div>
                </div>

            </div>
        </section>
    );
};

export default Experience;
