
import { motion } from "framer-motion";
import {
    ArrowDown,
    ArrowRight,
    Download,
    Sparkles,
    Code2,
    Layers3,
} from "lucide-react";
import { FaLinkedin } from 'react-icons/fa';

const Hero = () => {

    const linkedinUrl = "https://www.linkedin.com/in/konna-pravallika-66b337255/";

    return (
        <section
            id="home"
            className="relative min-h-screen overflow-hidden bg-[#09090f] text-white"
        >
            {/* Background effects */}
            <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-700/10 blur-[130px]" />
            <div className="pointer-events-none absolute right-0 top-20 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[150px]" />

            <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-20 pt-28 sm:px-10 lg:px-16">

                <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="order-2 lg:order-1"
                    >
                        {/* Availability / Experience badge */}
                        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2">
                            <Sparkles size={15} className="text-violet-400" />
                            <span className="text-xs font-medium tracking-wide text-violet-200">
                                JAVA FULL STACK DEVELOPER
                            </span>
                        </div>

                        {/* Main heading */}
                        <h1 className="max-w-3xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
                            Hello, I'm
                            <span className="mt-2 block bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
                                Pravallika
                                <br />
                                Konna.
                            </span>
                        </h1>

                        <h2 className="mt-6 text-xl font-medium text-gray-200 sm:text-2xl">
                            Building modern, scalable
                            <span className="text-violet-400"> web applications.</span>
                        </h2>

                        {/* Description */}
                        <p className="mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
                            Java Full Stack Developer with 2+ years of experience
                            developing enterprise web applications using Java,
                            Spring Boot, React and modern web technologies.
                            Passionate about building reliable solutions and
                            intuitive user experiences.
                        </p>

                        {/* Experience indicator */}
                        <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-gray-300">
                            <div className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-violet-400" />
                                <span>2+ Years Experience</span>
                            </div>

                            <span className="hidden h-1 w-1 rounded-full bg-gray-600 sm:block" />

                            <span>Enterprise Application Development</span>
                        </div>

                        {/* Buttons */}
                        <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">

                            <a
                                href="#contact"
                                className="group inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500 hover:shadow-violet-500/30"
                            >
                                Contact Me
                                <ArrowRight
                                    size={17}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </a>

                            <a
                                href="/Pravallika-Resume.pdf"
                                download="Pravallika-Konna-Resume.pdf"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/10"
                            >
                                <Download size={17} />
                                Download Resume
                            </a>

                            <a
                                href={linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/10"
                            >
                                <FaLinkedin size={17} />
                                LinkedIn
                            </a>

                        </div>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 30 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative order-1 mx-auto w-full max-w-md lg:order-2"
                    >
                        {/* Image background glow */}
                        <div className="absolute inset-0 scale-90 rounded-[40px] bg-gradient-to-br from-violet-600/40 to-indigo-600/20 blur-3xl" />

                        {/* Portrait frame */}
                        <div className="relative rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-3 shadow-2xl shadow-violet-950/40">

                            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-gradient-to-br from-violet-800 to-indigo-950">

                                <img
                                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&auto=format&fit=crop&q=85"
                                    alt="Temporary professional portrait"
                                    className="h-full w-full object-cover object-center"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                            </div>

                            {/* Floating technology card */}
                            <div className="absolute -left-10 top-16 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#17151f]/95 p-4 shadow-xl backdrop-blur-xl sm:flex">
                                <div className="rounded-xl bg-violet-500/15 p-3">
                                    <Code2 size={22} className="text-violet-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">Backend</p>
                                    <p className="text-xs text-gray-400">Java & Spring Boot</p>
                                </div>
                            </div>

                            {/* Second floating card */}
                            <div className="absolute -right-8 bottom-20 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#17151f]/95 p-4 shadow-xl backdrop-blur-xl sm:flex">
                                <div className="rounded-xl bg-indigo-500/15 p-3">
                                    <Layers3 size={22} className="text-indigo-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">Frontend</p>
                                    <p className="text-xs text-gray-400">React & TypeScript</p>
                                </div>
                            </div>

                        </div>
                    </motion.div>

                </div>

                {/* Scroll indicator */}
                <motion.a
                    href="#about"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-20 hidden w-fit items-center gap-3 text-sm text-gray-400 transition-colors hover:text-violet-400 md:flex"
                >
                    <ArrowDown size={18} className="animate-bounce text-violet-400" />
                    Scroll to explore
                </motion.a>

            </div>
        </section>
    );
};

export default Hero;
