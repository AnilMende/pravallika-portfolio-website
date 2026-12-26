
import { motion } from "framer-motion";
import {
    ArrowDown,
    ArrowRight,
    Download,
    Sparkles,
} from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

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

            {/* Hero Content */}
            <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pb-20 pt-28 text-center sm:px-10 lg:px-16">

                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex w-full flex-col items-center"
                >
                    {/* Professional Badge */}
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2">
                        <Sparkles size={15} className="text-violet-400" />
                        <span className="text-xs font-medium tracking-wide text-violet-200">
                            JAVA FULL STACK DEVELOPER
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
                        Hello, I'm
                        <span className="mt-2 block bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
                            Pravallika Konna
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <h2 className="mt-6 text-xl font-medium text-gray-200 sm:text-2xl">
                        Building modern, scalable
                        <span className="text-violet-400"> web applications.</span>
                    </h2>

                    {/* Description */}
                    <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
                        Java Full Stack Developer with 2+ years of experience
                        developing enterprise web applications using Java,
                        Spring Boot, React and modern web technologies.
                        Passionate about building reliable solutions and
                        intuitive user experiences.
                    </p>

                    {/* Experience Indicator */}

                    {/* Experience Highlights */}
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-8 sm:gap-12">

                        {/* Experience */}
                        <div className="text-center">
                            <div className="text-3xl font-bold tracking-tight text-violet-400 sm:text-4xl">
                                2+
                                <span className="ml-2 text-lg font-semibold text-white sm:text-xl">
                                    Years
                                </span>
                            </div>

                            <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-gray-400">
                                Professional Experience
                            </p>
                        </div>

                        {/* Vertical Divider */}
                        <div className="hidden h-12 w-px bg-gradient-to-b from-transparent via-violet-400/50 to-transparent sm:block" />

                        {/* Enterprise Development */}
                        <div className="text-center">
                            <div className="text-2xl font-bold tracking-tight text-violet-400 sm:text-3xl">
                                Enterprise
                            </div>

                            <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-gray-400">
                                Application Development
                            </p>
                        </div>

                    </div>


                    {/* CTA Buttons */}
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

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

                {/* Scroll Indicator */}
                <motion.a
                    href="#about"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-16 hidden items-center justify-center gap-3 text-sm text-gray-400 transition-colors hover:text-violet-400 md:flex"
                >
                    <ArrowDown size={18} className="animate-bounce text-violet-400" />
                    Scroll to explore
                </motion.a>

            </div>
        </section>
    );
};

export default Hero;
