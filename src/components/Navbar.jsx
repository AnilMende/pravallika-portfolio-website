
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
];

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
        const sections = navLinks
            .map((link) => document.querySelector(link.href))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-30% 0px -60% 0px",
                threshold: 0,
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return (
        <header className="fixed left-0 top-0 z-50 w-full border-b border-white/[0.06] bg-[#09090f]/80 backdrop-blur-xl">

            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-16">

                {/* Logo */}
                <a
                    href="#home"
                    onClick={closeMenu}
                    className="text-2xl font-bold tracking-tight text-white"
                >
                    Pravallika
                    <span className="text-violet-400">.</span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-7 lg:flex">
                    {navLinks.map((link) => {
                        const isActive =
                            activeSection === link.href.substring(1);

                        return (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`relative text-sm font-medium transition-colors duration-300 ${
                                    isActive
                                        ? "text-violet-400"
                                        : "text-gray-400 hover:text-white"
                                }`}
                            >
                                {link.name}

                                {isActive && (
                                    <motion.span
                                        layoutId="activeNavIndicator"
                                        className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-violet-500"
                                        transition={{
                                            type: "spring",
                                            stiffness: 380,
                                            damping: 30,
                                        }}
                                    />
                                )}
                            </a>
                        );
                    })}
                </div>

                {/* Desktop CTA */}
                <a
                    href="#contact"
                    className="hidden items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-300 transition-all duration-300 hover:border-violet-400 hover:bg-violet-500 hover:text-white lg:inline-flex"
                >
                    Let's Connect
                    <ArrowUpRight size={16} />
                </a>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-white transition-colors hover:border-violet-400/40 hover:text-violet-400 lg:hidden"
                >
                    {menuOpen ? <X size={23} /> : <Menu size={23} />}
                </button>

            </nav>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-white/[0.06] bg-[#0d0b15] lg:hidden"
                    >
                        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5 sm:px-10">

                            {navLinks.map((link) => {
                                const isActive =
                                    activeSection === link.href.substring(1);

                                return (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={closeMenu}
                                        className={`rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                                            isActive
                                                ? "bg-violet-500/10 text-violet-400"
                                                : "text-gray-400 hover:bg-white/[0.04] hover:text-white"
                                        }`}
                                    >
                                        {link.name}
                                    </a>
                                );
                            })}

                            <a
                                href="#contact"
                                onClick={closeMenu}
                                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
                            >
                                Let's Connect
                                <ArrowUpRight size={16} />
                            </a>

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </header>
    );
};

export default Navbar;
