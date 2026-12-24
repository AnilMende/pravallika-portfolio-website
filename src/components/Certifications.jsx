
import { motion } from "framer-motion";
import {
    Award,
    Network,
    Code2,
    Database,
    Globe,
    Braces,
    ExternalLink,
    Sparkles,
} from "lucide-react";

const certifications = [
    {
        id: 1,
        title: "Neo4j Certified Professional",
        issuer: "Neo4j GraphAcademy",
        category: "Graph Database",
        icon: Network,
        description:
            "Professional certification demonstrating knowledge of graph databases and the Neo4j ecosystem.",
        accent: "from-violet-500/20 to-indigo-500/5",
        tags: ["Neo4j", "Graph Database"],
    },
    {
        id: 2,
        title: "Frontend Developer",
        issuer: "HackerRank",
        category: "Frontend Development",
        icon: Code2,
        description:
            "Certification covering frontend development concepts and practical programming skills.",
        accent: "from-emerald-500/20 to-teal-500/5",
        tags: ["Frontend", "Web Development"],
    },
    {
        id: 3,
        title: "SQL",
        issuer: "HackerRank",
        category: "Database",
        icon: Database,
        description:
            "Certification demonstrating SQL knowledge and database query fundamentals.",
        accent: "from-blue-500/20 to-cyan-500/5",
        tags: ["SQL", "Database"],
    },
    {
        id: 4,
        title: "Java Programming",
        issuer: "Simplilearn",
        category: "Programming",
        icon: Braces,
        description:
            "Course certification covering Java programming fundamentals and core concepts.",
        accent: "from-orange-500/20 to-amber-500/5",
        tags: ["Java", "Programming"],
    },
    {
        id: 5,
        title: "HTML, CSS, and JavaScript",
        issuer: "Coursera",
        category: "Web Development",
        icon: Globe,
        description:
            "Course certification covering the core technologies used to build modern web interfaces.",
        accent: "from-pink-500/20 to-purple-500/5",
        tags: ["HTML", "CSS", "JavaScript"],
    },
];

const Certifications = () => {
    return (
        <section
            id="certifications"
            className="relative scroll-mt-10 overflow-hidden border-t border-white/[0.05] bg-[#0d0b15] px-6 py-24 text-white sm:px-10 lg:px-16"
        >
            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-violet-600/[0.06] blur-[130px]" />

            <div className="relative mx-auto max-w-7xl">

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
                            LEARNING & DEVELOPMENT
                        </span>
                    </div>

                    <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                        Certifications{" "}
                        <span className="text-violet-400">& Achievements</span>
                    </h2>

                    <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 to-purple-300" />

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400">
                        Professional certifications and continuous learning
                        that strengthen my technical knowledge and
                        development expertise.
                    </p>
                </motion.div>

                {/* Certification Count */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-10 flex w-fit items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-5 py-3"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10">
                        <Award size={21} className="text-violet-400" />
                    </div>

                    <div>
                        <p className="text-xl font-bold text-white">
                            {certifications.length}
                        </p>
                        <p className="text-xs text-gray-400">
                            Professional Certifications
                        </p>
                    </div>
                </motion.div>

                {/* Certification Cards */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    {certifications.map((certificate, index) => {
                        const Icon = certificate.icon;

                        return (
                            <motion.article
                                key={certificate.id}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{
                                    duration: 0.5,
                                    delay: (index % 3) * 0.1,
                                }}
                                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/[0.04]"
                            >
                                {/* Top accent */}
                                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${certificate.accent}`} />

                                {/* Icon and category */}
                                <div className="mb-7 flex items-center justify-between">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/[0.08] transition-all duration-300 group-hover:scale-110 group-hover:bg-violet-500/15">
                                        <Icon
                                            size={27}
                                            className="text-violet-300"
                                        />
                                    </div>

                                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium tracking-wide text-gray-400">
                                        {certificate.category}
                                    </span>
                                </div>

                                {/* Certificate Information */}
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold leading-snug text-white transition-colors group-hover:text-violet-300">
                                        {certificate.title}
                                    </h3>

                                    <p className="mt-2 text-sm font-medium text-violet-300">
                                        {certificate.issuer}
                                    </p>

                                    <p className="mt-4 text-sm leading-6 text-gray-400">
                                        {certificate.description}
                                    </p>
                                </div>

                                {/* Technology Tags */}
                                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                                    {certificate.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-md border border-white/[0.07] bg-white/[0.035] px-2.5 py-1.5 text-[11px] text-gray-400"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Bottom indicator */}
                                <div className="mt-5 flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <Award size={14} className="text-violet-400" />
                                        Professional Learning
                                    </div>

                                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition-all group-hover:border-violet-400/40 group-hover:bg-violet-500/10">
                                        <ExternalLink
                                            size={14}
                                            className="text-gray-500 transition-colors group-hover:text-violet-300"
                                        />
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                {/* Bottom Message */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-14 text-center"
                >
                    <p className="text-sm text-gray-500">
                        Continuous learning. Practical application.{" "}
                        <span className="text-violet-300">
                            Professional growth.
                        </span>
                    </p>
                </motion.div>

            </div>
        </section>
    );
};

export default Certifications;
