
import { motion } from "framer-motion";
import {
    BriefcaseBusiness,
    Code2,
    Network,
    Database,
    ArrowUpRight,
    Sparkles,
} from "lucide-react";

const highlights = [
    {
        icon: BriefcaseBusiness,
        title: "2+ Years Experience",
        description:
            "Professional experience contributing to enterprise software development.",
    },
    {
        icon: Code2,
        title: "Full Stack Development",
        description:
            "Building frontend interfaces and backend services using React, Java and Spring Boot.",
    },
    {
        icon: Network,
        title: "Enterprise Solutions",
        description:
            "Contributing to fraud knowledge platforms and interactive investigation workflows.",
    },
    {
        icon: Database,
        title: "API & Database Integration",
        description:
            "Working with REST APIs, GraphQL, Hibernate and relational and NoSQL databases.",
    },
];

const AboutMe = () => {
    return (
        <section
            id="about"
            className="relative scroll-mt-10 overflow-hidden border-t border-white/[0.05] bg-[#0d0b15] px-6 py-24 text-white sm:px-10 lg:px-16"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-600/[0.07] blur-[130px]" />

            <div className="relative mx-auto max-w-7xl">

                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="mb-16 text-center"
                >
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2">
                        <Sparkles size={15} className="text-violet-400" />
                        <span className="text-xs font-medium tracking-wider text-violet-300">
                            GET TO KNOW ME
                        </span>
                    </div>

                    <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                        About <span className="text-violet-400">Me</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400">
                        A little about my professional journey, technical
                        background and the work I enjoy building.
                    </p>
                </motion.div>

                {/* Main content */}
                <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_0.95fr]">

                    {/* Left: About content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
                            My Journey
                        </p>

                        <h3 className="max-w-xl text-3xl font-bold leading-snug sm:text-4xl">
                            Turning ideas into
                            <span className="text-violet-400">
                                {" "}meaningful digital solutions.
                            </span>
                        </h3>

                        <div className="mt-7 space-y-5 text-base leading-8 text-gray-400">

                            <p>
                                I'm Pravallika Konna, a Java Full Stack Developer
                                with over 2 years of professional experience in
                                designing and developing enterprise web applications.
                            </p>

                            <p>
                                My work spans both frontend and backend development,
                                using React, TypeScript, Java and Spring Boot to build
                                responsive interfaces, RESTful APIs and application
                                functionalities.
                            </p>

                            <p>
                                At DataEconomy, I've contributed to the development
                                of an Enterprise Fraud Knowledge Platform, working
                                across application modules, backend services,
                                database integrations and interactive graph
                                visualizations using KeyLines.
                            </p>

                            <p>
                                I enjoy solving engineering challenges, developing
                                reusable components, collaborating with teams and
                                continuously improving application quality.
                            </p>

                        </div>

                        {/* Bottom expertise tags */}
                        <div className="mt-8 flex flex-wrap gap-3">
                            {["Java", "Spring Boot", "React.js", "TypeScript", "REST APIs", "GraphQL"].map(
                                (skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-gray-300 transition-colors hover:border-violet-400/40 hover:text-violet-300"
                                    >
                                        {skill}
                                    </span>
                                )
                            )}
                        </div>

                    </motion.div>

                    {/* Right: Highlight cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        className="grid gap-4 sm:grid-cols-2"
                    >
                        {highlights.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-violet-500/[0.04]"
                                >
                                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/10 transition-colors group-hover:bg-violet-500/20">
                                        <Icon size={23} className="text-violet-400" />
                                    </div>

                                    <h4 className="mb-3 text-lg font-semibold text-white">
                                        {item.title}
                                    </h4>

                                    <p className="text-sm leading-7 text-gray-400">
                                        {item.description}
                                    </p>

                                    <ArrowUpRight
                                        size={18}
                                        className="mt-5 text-gray-600 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-violet-400"
                                    />
                                </motion.div>
                            );
                        })}
                    </motion.div>

                </div>

            </div>
        </section>
    );
};

export default AboutMe;
